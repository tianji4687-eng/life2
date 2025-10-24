import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Video,
  FileText,
  MessageSquare,
  Code,
  HelpCircle,
} from "lucide-react";

export default function Resources() {
  const resources = [
    {
      icon: <BookOpen className="w-8 h-8 text-blue-600" />,
      title: "完整文档",
      description:
        "详细的 API 文档和集成指南，帮助开发者快速上手。",
      link: "#",
    },
    {
      icon: <Video className="w-8 h-8 text-purple-600" />,
      title: "视频教程",
      description:
        "从基础到高级的视频教程，学习如何使用 LifeLog 的所有功能。",
      link: "#",
    },
    {
      icon: <FileText className="w-8 h-8 text-pink-600" />,
      title: "博客文章",
      description:
        "最新的技巧、最佳实践和行业新闻，定期更新。",
      link: "#",
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-green-600" />,
      title: "社区论坛",
      description:
        "与其他用户交流、分享经验和获取帮助。",
      link: "#",
    },
    {
      icon: <Code className="w-8 h-8 text-yellow-600" />,
      title: "代码示例",
      description:
        "各种编程语言的代码示例和项目模板。",
      link: "#",
    },
    {
      icon: <HelpCircle className="w-8 h-8 text-indigo-600" />,
      title: "常见问题",
      description:
        "快速查找常见问题的答案和解决方案。",
      link: "#",
    },
  ];

  const tutorials = [
    {
      title: "如何开始你的第一个视频",
      duration: "5 分钟",
      level: "初级",
    },
    {
      title: "视频编辑高级技巧",
      duration: "15 分钟",
      level: "中级",
    },
    {
      title: "使用 AI 增强工具优化视频",
      duration: "10 分钟",
      level: "中级",
    },
    {
      title: "为社交媒体优化视频",
      duration: "12 分钟",
      level: "高级",
    },
    {
      title: "创建专业的视频系列",
      duration: "20 分钟",
      level: "高级",
    },
    {
      title: "使用 API 构建自定义应用",
      duration: "30 分钟",
      level: "高级",
    },
  ];

  const docs = [
    {
      title: "API 参考",
      description: "完整的 API 端点和参数文档",
    },
    {
      title: "SDK 文档",
      description: "JavaScript、Python 和 Go SDK 的文档",
    },
    {
      title: "集成指南",
      description: "与第三方服务集成的步骤指南",
    },
    {
      title: "安全最佳实践",
      description: "保护你的数据和隐私的指南",
    },
    {
      title: "性能优化",
      description: "优化视频处理和上传速度",
    },
    {
      title: "故障排除",
      description: "常见问题和解决方案",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              学习和资源
            </h1>
            <p className="text-lg text-gray-600">
              获取文档、教程和支持，充分利用 LifeLog 的所有功能。
            </p>
          </div>
        </div>
      </section>

      {/* Main Resources Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <a
                key={index}
                href={resource.link}
                className="bg-gray-50 rounded-xl p-8 hover:shadow-lg hover:bg-white transition-all group"
              >
                <div className="mb-4 group-hover:scale-110 transition-transform">
                  {resource.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {resource.title}
                </h3>
                <p className="text-gray-600 mb-4">{resource.description}</p>
                <span className="text-blue-600 font-medium group-hover:underline">
                  了解更多 →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Tutorials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            热门教程
          </h2>
          <p className="text-gray-600 mb-12">
            从初级到高级，学习如何最大化利用 LifeLog
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutorials.map((tutorial, index) => (
              <a
                key={index}
                href="#"
                className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <Video className="w-6 h-6 text-blue-600" />
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      tutorial.level === "初级"
                        ? "bg-green-100 text-green-800"
                        : tutorial.level === "中级"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                    }`}
                  >
                    {tutorial.level}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {tutorial.title}
                </h3>
                <p className="text-sm text-gray-600">{tutorial.duration}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            文档
          </h2>
          <p className="text-gray-600 mb-12">
            详细的参考文档和指南
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {docs.map((doc, index) => (
              <a
                key={index}
                href="#"
                className="bg-gray-50 rounded-lg p-6 hover:shadow-lg hover:bg-white transition-all"
              >
                <FileText className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {doc.title}
                </h3>
                <p className="text-gray-600 text-sm">{doc.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
              需要帮助？
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-6 text-center">
                <MessageSquare className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  实时聊天支持
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  与我们的支持团队实时交流
                </p>
                <Button variant="outline" className="w-full">
                  开始聊天
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 text-center">
                <HelpCircle className="w-8 h-8 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  常见问题
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  查看常见问题和答案
                </p>
                <Button variant="outline" className="w-full">
                  查看 FAQ
                </Button>
              </div>

              <div className="bg-white rounded-lg p-6 text-center">
                <FileText className="w-8 h-8 text-pink-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  提交工单
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  创建支持工单获取帮助
                </p>
                <Button variant="outline" className="w-full">
                  提交工单
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              加入我们的社区
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              与其他 LifeLog 用户交流、分享你的作品和获取灵感。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-blue-600 hover:bg-blue-700 px-8 py-6">
                加入 Discord
              </Button>
              <Button variant="outline" className="px-8 py-6">
                访问论坛
              </Button>
              <Button variant="outline" className="px-8 py-6">
                关注社交媒体
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

