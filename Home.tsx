import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Play, Video, Share2, Zap, Users, Shield } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: <Video className="w-8 h-8 text-blue-600" />,
      title: "视频记录",
      description: "轻松拍摄和编辑视频，记录生活中的每一个精彩时刻",
    },
    {
      icon: <Share2 className="w-8 h-8 text-purple-600" />,
      title: "即时分享",
      description: "与朋友和家人分享你的故事，建立专属的回忆库",
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-600" />,
      title: "智能编辑",
      description: "AI 驱动的编辑工具，让你的视频更加专业和精美",
    },
    {
      icon: <Users className="w-8 h-8 text-pink-600" />,
      title: "社区互动",
      description: "发现其他用户的故事，点赞、评论和互动",
    },
    {
      icon: <Shield className="w-8 h-8 text-green-600" />,
      title: "隐私保护",
      description: "完全控制你的内容，选择谁可以看到你的记录",
    },
    {
      icon: <Zap className="w-8 h-8 text-indigo-600" />,
      title: "云端存储",
      description: "安全的云端备份，随时随地访问你的回忆",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                记录生活，
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  分享故事
                </span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                LifeLog 是一个强大的视频日志应用，让你轻松记录生活中的每一个精彩时刻。通过智能编辑和社区分享，让你的故事被更多人看见。
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/getting-started">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
                    <Play className="w-5 h-5 mr-2" />
                    立即开始
                  </Button>
                </Link>
                <Link href="/features">
                  <Button
                    variant="outline"
                    className="px-8 py-6 text-lg border-2"
                  >
                    了解功能
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-gray-500 mt-6">
                ✓ 免费开始 ✓ 无需信用卡 ✓ 立即使用
              </p>
            </div>

            {/* Right Visual */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl aspect-square flex items-center justify-center shadow-2xl">
                <div className="text-center">
                  <Video className="w-24 h-24 text-white mx-auto mb-4" />
                  <p className="text-white text-xl font-semibold">
                    开始你的视频日志
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-4 shadow-lg max-w-xs">
                <p className="text-sm font-semibold text-gray-900">
                  已有 50,000+ 用户
                </p>
                <p className="text-xs text-gray-600">
                  正在使用 LifeLog 记录他们的生活
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              强大的功能
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              LifeLog 提供了一套完整的工具，帮助你轻松创建、编辑和分享视频日志
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold mb-2">50K+</p>
              <p className="text-blue-100">活跃用户</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">1M+</p>
              <p className="text-blue-100">视频记录</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">99.9%</p>
              <p className="text-blue-100">可用性</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">24/7</p>
              <p className="text-blue-100">客户支持</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            准备好开始了吗？
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            加入数万名用户，开始记录你的生活故事。完全免费，无需信用卡。
          </p>
          <Link href="/getting-started">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-6 text-lg">
              立即开始使用
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

