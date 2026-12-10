import type { QuizTestCase } from "@app/types";

export function getCppToRunCode({
  currentCode,
  testCases,
  functionToBeTestedName,
}: {
  currentCode: string;
  testCases: Omit<QuizTestCase, "output">[] | undefined;
  functionToBeTestedName: string;
}) {
  const cStyleTestCases = testCases
    ? testCases
        .map(
          (tc) =>
            `  {${JSON.stringify(String(tc.id))}, ${JSON.stringify(String(tc.input ?? ""))}}`,
        )
        .join(",\n")
    : "";

  const isMainTest =
    functionToBeTestedName === "main" || functionToBeTestedName === "user_main";

  return `
#include <iostream>
#include <string>
#include <vector>
#include <sstream>
#include <type_traits>
#include <bitset>
#include <tuple>
#include <optional>
#include <iomanip>

#define main user_main

${currentCode}

#undef main

// --- Test Runner Harness ---
struct TestCase {
    std::string id;
    std::string input;
};

struct ParsedToken {
    std::string raw;
    std::optional<double> numeric;
};

std::vector<ParsedToken> parseArgs(const std::string& input) {
    std::vector<ParsedToken> args;
    if (input.empty()) return args;

    std::stringstream ss(input);
    std::string token;
    while (std::getline(ss, token, '_')) {
        std::stringstream converter(token);
        double numericValue;
        if (converter >> numericValue && converter.eof()) {
            args.push_back({token, numericValue});
        } else {
            args.push_back({token, std::nullopt});
        }
    }
    return args;
}

template <typename T>
struct clog_is_bitset : std::false_type {};

template <size_t N>
struct clog_is_bitset<std::bitset<N>> : std::true_type {};

std::string escapeJsonString(const std::string& str) {
    std::ostringstream oss;
    for (unsigned char c : str) {
        switch (c) {
            case '"':  oss << "\\\\\\""; break;
            case '\\\\': oss << "\\\\\\\\"; break;
            case '\\b': oss << "\\\\b"; break;
            case '\\f': oss << "\\\\f"; break;
            case '\\n': oss << "\\\\n"; break;
            case '\\r': oss << "\\\\r"; break;
            case '\\t': oss << "\\\\t"; break;
            default:
                if (c < 0x20) {
                    oss << "\\\\u" << std::hex << std::setw(4) << std::setfill('0') << static_cast<int>(c);
                } else {
                    oss << c;
                }
        }
    }
    return oss.str();
}

template <typename T>
std::string formatJsonValue(const T& val) {
    using DecayedT = std::decay_t<T>;
    std::stringstream ss;
    if constexpr (std::is_same_v<DecayedT, std::string>) {
        ss << "\\"" << escapeJsonString(val) << "\\"";
    } else if constexpr (std::is_same_v<DecayedT, const char*> || std::is_same_v<DecayedT, char*>) {
        ss << (val ? "\\"" + escapeJsonString(val) + "\\"" : "null");
    } else if constexpr (std::is_same_v<DecayedT, bool>) {
        ss << (val ? "true" : "false");
    } else if constexpr (std::is_same_v<DecayedT, char>) {
        ss << "\\"" << escapeJsonString(std::string(1, val)) << "\\"";
    } else if constexpr (clog_is_bitset<DecayedT>::value) {
        ss << "\\"" << val.to_string() << "\\"";
    } else {
        ss << val;
    }
    return ss.str();
}

template <typename TargetType>
TargetType safeCastToken(const ParsedToken& token) {
    static_assert(!std::is_pointer_v<TargetType>,
        "Pointer parameters (e.g. int*, char*, or C-style arrays) are not supported by the automatic test runner.");

    if constexpr (std::is_same_v<TargetType, bool>) {
        if (token.raw == "true" || token.raw == "1") return true;
        if (token.raw == "false" || token.raw == "0") return false;
        return token.numeric.has_value() ? (*token.numeric != 0.0) : false;
    } else if constexpr (std::is_same_v<TargetType, char>) {
        return token.raw.empty() ? '\\0' : token.raw[0];
    } else if constexpr (std::is_arithmetic_v<TargetType>) {
        if (token.numeric.has_value()) {
            return static_cast<TargetType>(*token.numeric);
        }
        return TargetType{};
    } else if constexpr (std::is_same_v<TargetType, std::string>) {
        return token.raw;
    } else {
        return TargetType{};
    }
}

template <typename Ret, typename... Args, size_t... Is>
auto invokeHelper(Ret(*func)(Args...), const std::vector<ParsedToken>& args, std::index_sequence<Is...>) {
    auto boundArgs = std::make_tuple(safeCastToken<std::decay_t<Args>>(args[Is])...);
    if constexpr (std::is_void_v<Ret>) {
        func(std::get<Is>(boundArgs)...);
        return std::string("null");
    } else {
        return formatJsonValue(func(std::get<Is>(boundArgs)...));
    }
}

template <typename Ret, typename... Args>
std::string dynamicSpreadInvoke(Ret(*func)(Args...), const std::vector<ParsedToken>& args) {
    if (args.size() < sizeof...(Args)) return "null";
    return invokeHelper(func, args, std::make_index_sequence<sizeof...(Args)>{});
}

int main() {
    std::stringstream noiseBuffer;
    std::streambuf* oldCoutBuffer = std::cout.rdbuf(noiseBuffer.rdbuf());
    std::streambuf* oldCinBuffer = std::cin.rdbuf();

    std::vector<TestCase> testCases = {
${cStyleTestCases}
    };

    std::stringstream resultsJson;
    resultsJson << "[";
    
    for (size_t i = 0; i < testCases.size(); ++i) {
        const auto& testCase = testCases[i];
        resultsJson << "{\\"testCaseId\\":\\"" << escapeJsonString(testCase.id) << "\\",\\"output\\":";

        noiseBuffer.str("");
        noiseBuffer.clear();
        
        try {
            ${
              isMainTest
                ? `std::stringstream inputBuffer(testCase.input);
            std::cin.rdbuf(inputBuffer.rdbuf());
            user_main();
            std::cout.flush();
            resultsJson << formatJsonValue(noiseBuffer.str());`
                : functionToBeTestedName
                  ? `std::vector<ParsedToken> args = parseArgs(testCase.input);
            resultsJson << dynamicSpreadInvoke(&::${functionToBeTestedName}, args);`
                  : `resultsJson << "null";`
            }
        } catch (...) {
            resultsJson << "null";
        }
        
        resultsJson << "}";
        if (i < testCases.size() - 1) {
            resultsJson << ",";
        }
    }
    
    resultsJson << "]";

    std::cin.rdbuf(oldCinBuffer);
    std::cout.rdbuf(oldCoutBuffer);
    std::cout << resultsJson.str() << std::endl;

    return 0;
}
`;
}
