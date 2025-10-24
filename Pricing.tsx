import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "免费版",
      price: "¥0",
      period: "永久免费",
      description: "适合刚开始的创作者",
      features: [
        "基础视频编辑",
        "5 个滤镜",
        "1GB 云存储",
        "标准分享",
        "社区访问",
        "基础支持",
      ],
      cta: "立即开始",
      highlighted: false,
    },
    {
      name: "专业版",
      price: "¥99",
      period: "每月",
      description: "适合专业创作者",
      features: [
        "高级视频编辑",
        "100+ 滤镜和效果",
        "100GB 云存储",
        "4K 视频导出",
        "优先社区推荐",
        "优先支持",
        "无水印导出",
        "AI 增强工具",
      ],
      cta: "升级到专业版",
      highlighted: true,
    },
    {
      name: "企业版",
      price: "¥999",
      period: "每月",
      description: "适合企业和团队",
      features: [
        "所有专业版功能",
        "无限云存储",
        "团队协作工具",
        "API 访问",
        "自定义品牌",
        "24/7 专属支持",
        "高级分析",
        "白标解决方案",
      ],
      cta: "联系销售",
      highlighted: false,
    },
  ];

  const faqs = [
    {
      question: "我可以随时升级或降级吗？",
      answer:
        "是的，你可以随时升级或降级你的计划。如果降级，将按比例退款。",
    },
    {
      question: "是否有免费试用？",
      answer:
        "免费版本就是永久免费试用。专业版和企业版提供 14 天免费试用。",
    },
    {
      question: "支持哪些付款方式？",
      answer:
        "我们支持信用卡、支付宝、微信支付等多种付款方式。",
    },
    {
      question: "如何取消订阅？",
      answer:
        "你可以在账户设置中随时取消订阅。取消后，你仍可以访问已下载的内容。",
    },
    {
      question: "企业版包括什么？",
      answer:
        "企业版包括无限存储、团队协作、API 访问、自定义品牌和 24/7 支持。",
    },
    {
      question: "是否有年度订阅折扣？",
      answer:
        "是的，年度订阅可享受 20% 的折扣。联系我们的销售团队了解更多。",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              简单透明的定价
            </h1>
            <p className="text-lg text-gray-600">
              选择适合你的计划，开始创作。无隐藏费用，随时取消。
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl p-8 transition-all ${
                  plan.highlighted
                    ? "bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-2xl scale-105"
                    : "bg-gray-50 border-2 border-gray-200 text-gray-900"
                }`}
              >
                {plan.highlighted && (
                  <div className="bg-white text-blue-600 inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4">
                    最受欢迎
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p
                  className={`text-sm mb-6 ${
                    plan.highlighted ? "text-blue-100" : "text-gray-600"
                  }`}
                >
                  {plan.description}
                </p>

                <div className="mb-6">
                  <span className="text-5xl font-bold">{plan.price}</span>
                  <span
                    className={`text-sm ml-2 ${
                      plan.highlighted ? "text-blue-100" : "text-gray-600"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                <Button
                  className={`w-full mb-8 py-6 text-lg font-semibold ${
                    plan.highlighted
                      ? "bg-white text-blue-600 hover:bg-gray-100"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {plan.cta}
                </Button>

                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Check
                        className={`w-5 h-5 ${
                          plan.highlighted
                            ? "text-white"
                            : "text-blue-600"
                        }`}
                      />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-16">
            详细功能对比
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-gray-100 border-b-2 border-gray-200">
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">
                    功能
                  </th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-900">
                    免费版
                  </th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-900">
                    专业版
                  </th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-900">
                    企业版
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "视频编辑", free: "✓", pro: "✓", enterprise: "✓" },
                  {
                    name: "滤镜数量",
                    free: "5",
                    pro: "100+",
                    enterprise: "无限",
                  },
                  {
                    name: "云存储",
                    free: "1GB",
                    pro: "100GB",
                    enterprise: "无限",
                  },
                  {
                    name: "视频导出",
                    free: "1080P",
                    pro: "4K",
                    enterprise: "4K+",
                  },
                  { name: "无水印", free: "✗", pro: "✓", enterprise: "✓" },
                  { name: "AI 增强", free: "✗", pro: "✓", enterprise: "✓" },
                  {
                    name: "团队协作",
                    free: "✗",
                    pro: "✗",
                    enterprise: "✓",
                  },
                  { name: "API 访问", free: "✗", pro: "✗", enterprise: "✓" },
                  {
                    name: "优先支持",
                    free: "✗",
                    pro: "✓",
                    enterprise: "✓",
                  },
                ].map((row, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-200 hover:bg-gray-50"
                  >
                    <td className="py-4 px-6 font-medium text-gray-900">
                      {row.name}
                    </td>
                    <td className="text-center py-4 px-6 text-gray-700">
                      {row.free}
                    </td>
                    <td className="text-center py-4 px-6 text-gray-700">
                      {row.pro}
                    </td>
                    <td className="text-center py-4 px-6 text-gray-700">
                      {row.enterprise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-16">
            常见问题
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            选择适合你的计划
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            立即开始，享受 LifeLog 的所有功能。无需信用卡，随时升级或取消。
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

