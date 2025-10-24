import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Video,
  Edit3,
  Share2,
  Zap,
  Users,
  Shield,
  Cloud,
  Smartphone,
  Palette,
  Filter,
  Music,
  Layers,
} from "lucide-react";

export default function Features() {
  const mainFeatures = [
    {
      icon: <Video className="w-12 h-12 text-blue-600" />,
      title: "专业视频编辑",
      description:
        "内置强大的视频编辑工具，包括裁剪、旋转、速度调整等功能。支持多种视频格式和分辨率。",
      details: [
        "支持 4K 视频",
        "多层编辑",
        "实时预览",
        "批量处理",
      ],
    },
    {
      icon: <Palette className="w-12 h-12 text-purple-600" />,
      title: "创意滤镜和效果",
      description:
        "超过 100+ 种专业滤镜和特效，让你的视频更加生动有趣。实时应用和预览。",
      details: [
        "100+ 滤镜库",
        "自定义效果",
        "转场动画",
        "文字叠加",
      ],
    },
    {
      icon: <Music className="w-12 h-12 text-pink-600" />,
      title: "音乐和音效",
      description:
        "访问数千首免版税音乐和音效库，为你的视频增添完美的背景音乐。",
      details: [
        "免版税音乐库",
        "音效库",
        "音量调整",
        "音频混合",
      ],
    },
    {
      icon: <Share2 className="w-12 h-12 text-green-600" />,
      title: "一键分享",
      description:
        "直接分享到所有主流社交媒体平台，包括 YouTube、Instagram、TikTok 等。",
      details: [
        "多平台支持",
        "自动优化",
        "计划发布",
        "分析统计",
      ],
    },
    {
      icon: <Users className="w-12 h-12 text-yellow-600" />,
      title: "社区互动",
      description:
        "与其他创作者互动，发现灵感，参与挑战和竞赛，建立你的粉丝社区。",
      details: [
        "评论和点赞",
        "粉丝系统",
        "创意挑战",
        "排行榜",
      ],
    },
    {
      icon: <Cloud className="w-12 h-12 text-indigo-600" />,
      title: "云端存储",
      description:
        "安全的云端备份，保护你的所有视频和项目。随时随地访问你的内容。",
      details: [
        "无限存储",
        "自动备份",
        "版本控制",
        "离线访问",
      ],
    },
  ];

  const additionalFeatures = [
    { icon: <Smartphone className="w-6 h-6" />, name: "移动应用" },
    { icon: <Shield className="w-6 h-6" />, name: "隐私保护" },
    { icon: <Zap className="w-6 h-6" />, name: "快速处理" },
    { icon: <Layers className="w-6 h-6" />, name: "高级导出" },
    { icon: <Filter className="w-6 h-6" />, name: "AI 增强" },
    { icon: <Edit3 className="w-6 h-6" />, name: "模板库" },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              强大的功能，
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                轻松使用
              </span>
            </h1>
            <p className="text-lg text-gray-600">
              LifeLog 提供了一套完整的视频创作工具，无论你是初学者还是专业创作者，都能找到适合的功能。
            </p>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          {mainFeatures.map((feature, index) => (
            <div
              key={index}
              className={`mb-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "md:grid-cols-2 md:[direction:rtl]" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "md:[direction:ltr]" : ""}>
                <div className="mb-6">{feature.icon}</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  {feature.description}
                </p>
                <ul className="space-y-3">
                  {feature.details.map((detail, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span className="text-gray-700">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl opacity-20 mb-4">📹</div>
                  <p className="text-gray-500">功能演示</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-16">
            更多功能
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {additionalFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 text-center hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-center mb-4 text-blue-600">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {feature.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-16">
            功能对比
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-4 font-semibold text-gray-900">
                    功能
                  </th>
                  <th className="text-center py-4 px-4 font-semibold text-gray-900">
                    免费版
                  </th>
                  <th className="text-center py-4 px-4 font-semibold text-gray-900">
                    专业版
                  </th>
                  <th className="text-center py-4 px-4 font-semibold text-gray-900">
                    企业版
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  "视频编辑",
                  "滤镜和效果",
                  "音乐库",
                  "社交分享",
                  "云端存储",
                  "4K 导出",
                  "AI 增强",
                  "优先支持",
                ].map((feature, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-200 hover:bg-gray-50"
                  >
                    <td className="py-4 px-4 text-gray-900">{feature}</td>
                    <td className="text-center py-4 px-4">✓</td>
                    <td className="text-center py-4 px-4">✓</td>
                    <td className="text-center py-4 px-4">✓</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            开始探索所有功能
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            立即注册，免费体验 LifeLog 的所有功能。无需信用卡，随时取消。
          </p>
          <Link href="/getting-started">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 px-10 py-6 text-lg font-semibold">
              立即开始
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

