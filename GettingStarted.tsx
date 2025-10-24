import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Download,
  UserPlus,
  Video,
  Share2,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

export default function GettingStarted() {
  const steps = [
    {
      number: 1,
      icon: <Download className="w-8 h-8 text-blue-600" />,
      title: "下载应用",
      description:
        "从 App Store 或 Google Play 下载 LifeLog，或在网页版直接使用。",
      details: [
        "iOS 13+ 或 Android 8+",
        "需要 100MB 存储空间",
        "支持离线使用",
      ],
    },
    {
      number: 2,
      icon: <UserPlus className="w-8 h-8 text-purple-600" />,
      title: "创建账户",
      description:
        "使用邮箱或社交媒体账户注册。验证邮箱后即可开始使用。",
      details: [
        "支持邮箱、Google、Apple 登录",
        "设置个人资料和头像",
        "选择隐私设置",
      ],
    },
    {
      number: 3,
      icon: <Video className="w-8 h-8 text-pink-600" />,
      title: "拍摄你的第一个视频",
      description:
        "打开应用，点击录制按钮开始拍摄。支持实时预览和即时编辑。",
      details: [
        "支持 4K 录制",
        "实时滤镜预览",
        "自动防抖",
      ],
    },
    {
      number: 4,
      icon: <Share2 className="w-8 h-8 text-green-600" />,
      title: "编辑和分享",
      description:
        "使用强大的编辑工具优化你的视频，然后分享到社交媒体或保存到云端。",
      details: [
        "拖拽编辑界面",
        "一键分享到多个平台",
        "自动备份到云端",
      ],
    },
  ];

  const systemRequirements = [
    { name: "操作系统", value: "iOS 13+, Android 8+, Windows 10+, macOS 10.14+" },
    { name: "存储空间", value: "至少 100MB 可用空间" },
    { name: "网络连接", value: "建议 4G 或 WiFi 连接" },
    { name: "处理器", value: "双核 1.5GHz 或更高" },
    { name: "内存", value: "至少 2GB RAM" },
    { name: "浏览器", value: "Chrome 90+, Safari 14+, Firefox 88+" },
  ];

  const faqItems = [
    {
      question: "LifeLog 完全免费吗？",
      answer:
        "LifeLog 提供免费版本，包含基础功能。专业版和企业版提供更多高级功能。",
    },
    {
      question: "我可以在多个设备上使用吗？",
      answer:
        "是的，你可以在所有设备上登录同一账户。你的视频和项目会自动同步。",
    },
    {
      question: "我的视频数据安全吗？",
      answer:
        "我们使用企业级加密保护你的数据。所有视频都存储在安全的云服务器上。",
    },
    {
      question: "如何导出我的视频？",
      answer:
        "你可以以多种格式导出视频，包括 MP4、MOV、WebM 等。支持 1080P 到 4K 分辨率。",
    },
    {
      question: "LifeLog 支持哪些视频格式？",
      answer:
        "支持 MP4、MOV、AVI、WebM、MKV 等常见格式。我们会自动转换不兼容的格式。",
    },
    {
      question: "我可以取消订阅吗？",
      answer:
        "是的，你可以随时取消订阅。取消后，你仍可以访问已下载的内容。",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              开始使用 LifeLog
            </h1>
            <p className="text-lg text-gray-600">
              只需 4 个简单步骤，开始记录和分享你的生活故事。
            </p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="mb-12 last:mb-0">
                <div className="flex gap-8">
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold text-xl">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-12 border-b border-gray-200 last:border-b-0">
                    <div className="mb-4">{step.icon}</div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">
                      {step.title}
                    </h2>
                    <p className="text-lg text-gray-600 mb-6">
                      {step.description}
                    </p>

                    <div className="bg-gray-50 rounded-lg p-6">
                      <p className="text-sm font-semibold text-gray-900 mb-3">
                        包含内容：
                      </p>
                      <ul className="space-y-2">
                        {step.details.map((detail, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-2 text-gray-700"
                          >
                            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* System Requirements */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            系统要求
          </h2>

          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              {systemRequirements.map((req, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-6 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900">
                    {req.name}
                  </span>
                  <span className="text-gray-600">{req.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            快速链接
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <a
              href="#"
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 hover:shadow-lg transition-shadow text-center"
            >
              <Download className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">
                下载应用
              </h3>
              <p className="text-sm text-gray-600">
                获取 iOS、Android 或网页版
              </p>
            </a>

            <a
              href="/features"
              className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 hover:shadow-lg transition-shadow text-center"
            >
              <Video className="w-8 h-8 text-purple-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">
                了解功能
              </h3>
              <p className="text-sm text-gray-600">
                探索 LifeLog 的所有功能
              </p>
            </a>

            <a
              href="/resources"
              className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg p-6 hover:shadow-lg transition-shadow text-center"
            >
              <Share2 className="w-8 h-8 text-pink-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">
                查看资源
              </h3>
              <p className="text-sm text-gray-600">
                教程、文档和支持
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-16">
            常见问题
          </h2>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {item.question}
                </h3>
                <p className="text-gray-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              准备好了吗？
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              立即开始使用 LifeLog，记录你的生活故事。无需信用卡，完全免费。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-blue-600 hover:bg-gray-100 px-10 py-6 text-lg font-semibold flex items-center justify-center gap-2">
                立即开始 <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white/10 px-10 py-6 text-lg font-semibold"
              >
                观看演示
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

