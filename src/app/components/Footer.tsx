import Link from "next/link";

const FOOTER_DISCLAIMER =
  "本网站及「塔塔印度支付」为独立运营的第三方服务，并不是印度塔塔集团（Tata Group）官方渠道，与 Tata Sons 及其关联公司无隶属、授权或合作关系；名称仅为中文品牌，相关名称及商标归其各自权利人所有。";

type FooterVariant = "default" | "payment-system";

const VARIANTS: Record<
  FooterVariant,
  {
    description: string;
    columnTwoTitle: string;
    columnTwoItems: string[];
    columnThreeTitle: string;
    columnThreeItems: string[];
    contactLastItem: string;
    copyrightNote: string;
  }
> = {
  default: {
    description:
      "专业的印度支付服务商，致力于为出海企业提供安全、快捷的一站式跨境支付解决方案。",
    columnTwoTitle: "支付产品",
    columnTwoItems: [
      "印度UPI支付",
      "Paytm原生支付",
      "PhonePe支付",
      "聚合支付通道",
      "巴基斯坦支付",
    ],
    columnThreeTitle: "应用场景",
    columnThreeItems: ["游戏充值", "社交直播", "电商购物", "数字内容", "跨境贸易"],
    contactLastItem: "⚡ D0实时结算",
    copyrightNote: "印度支付领域的领先专家",
  },
  "payment-system": {
    description:
      "专业的海外三方支付系统服务商，为出海企业提供安全、快捷的一站式支付解决方案。",
    columnTwoTitle: "三方支付系统",
    columnTwoItems: [
      "印度支付通道",
      "印尼支付通道",
      "越南支付通道",
      "全球17国支付",
      "智能预警系统",
    ],
    columnThreeTitle: "系统功能",
    columnThreeItems: [
      "纯协议回调",
      "查单机器人",
      "记账机器人",
      "精修收银台",
      "跑分平台模式",
    ],
    contactLastItem: "⚡ 快速接入部署",
    copyrightNote: "专业海外三方支付系统服务商",
  },
};

export default function Footer({ variant = "default" }: { variant?: FooterVariant }) {
  const copy = VARIANTS[variant];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold">🏛️</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">塔塔印度支付</h3>
              </div>
            </div>
            <p className="text-gray-400">{copy.description}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{copy.columnTwoTitle}</h3>
            <ul className="space-y-2 text-gray-400">
              {copy.columnTwoItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{copy.columnThreeTitle}</h3>
            <ul className="space-y-2 text-gray-400">
              {copy.columnThreeItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">联系我们</h3>
            <ul className="space-y-2 text-gray-400">
              <li>📱 Telegram: @zfxt5</li>
              <li>🌐 官方网站: indiapayment.org</li>
              <li>🕐 7x24小时技术支持</li>
              <li>{copy.contactLastItem}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2026 塔塔印度支付. 保留所有权利. | {copy.copyrightNote}</p>
          <p className="mt-3 text-xs text-gray-500 leading-relaxed max-w-4xl mx-auto">
            {FOOTER_DISCLAIMER}{" "}
            <Link
              href="/disclaimer"
              className="underline underline-offset-2 hover:text-gray-300"
            >
              查看免责声明
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
