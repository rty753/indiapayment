import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "免责声明 | 塔塔印度支付",
  description:
    "关于本网站及塔塔印度支付的正式声明：本服务为独立运营的第三方服务，并不是印度塔塔集团官方渠道，与印度塔塔集团（Tata Group）、Tata Sons 及其关联公司不存在隶属、授权或合作关系。",
  alternates: {
    canonical: "https://indiapayment.org/disclaimer",
  },
  openGraph: {
    title: "免责声明 | 塔塔印度支付",
    description:
      "本网站及塔塔印度支付为独立运营的第三方服务，与印度塔塔集团（Tata Group）、Tata Sons 及其关联公司不存在隶属、授权或合作关系。",
    url: "https://indiapayment.org/disclaimer",
    siteName: "塔塔印度支付",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "免责声明 | 塔塔印度支付",
    description:
      "本网站及塔塔印度支付为独立运营的第三方服务，与印度塔塔集团（Tata Group）、Tata Sons 及其关联公司不存在隶属、授权或合作关系。",
  },
};

export default function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      <section className="pt-32 pb-12 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8">
            <ArrowLeft className="w-5 h-5 mr-2" />
            返回首页
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">免责声明</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            本声明旨在就本网站及「塔塔印度支付」的运营性质与品牌关系作出正式说明，避免产生误解。
          </p>
          <p className="text-sm text-gray-500 mt-4">更新日期：2026年11月30日</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-gray-700 leading-relaxed">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">一、独立运营的第三方服务</h2>
            <p>
              本网站（https://indiapayment.org，以下简称「本网站」）以及以「塔塔印度支付」名义提供的相关系统与服务，由本网站运营方独立开发、独立运营并独立承担相应责任，属于独立运营的第三方支付技术服务。本网站及「塔塔印度支付」并非印度塔塔公司或印度塔塔集团的官方网站、官方机构、官方业务渠道或官方产品。
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">二、与印度塔塔集团不存在关联</h2>
            <p>
              本网站及「塔塔印度支付」与印度塔塔集团（Tata Group）、Tata Sons Private Limited（Tata Sons）及其子公司、关联公司、分支机构或授权代表之间，不存在任何隶属、控股、授权、许可、代理、赞助、代言或合作伙伴关系。任何第三方均不得将本网站或「塔塔印度支付」理解为上述主体的官方渠道、授权合作方、关联企业或下属机构。
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">三、名称仅为中文品牌标识</h2>
            <p>
              「塔塔印度支付」仅为面向中文用户使用的品牌名称，用于标识本网站所提供的独立第三方服务。采用该中文名称，并不表示本网站已获得印度塔塔集团（Tata Group）、Tata Sons 或其他使用「Tata」或「塔塔」字样之主体的授权，也不表示本网站与上述主体存在任何法律上的关联。
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">四、商标与知识产权</h2>
            <p>
              「Tata」「塔塔」、Tata Group、Tata Sons 以及其他可能在本网站或本声明中被提及的相关名称、标识与商标，均归其各自权利人所有。本网站提及上述名称，仅为澄清本服务与上述主体不存在关联，不构成对相关商标或商号的使用许可，亦不表示上述权利人对本网站予以认可、赞助或与本网站存在合作。
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">五、请通过官方渠道核实</h2>
            <p>
              如您需要与印度塔塔集团（Tata Group）或其关联公司开展业务或核实官方信息，请直接通过其官方渠道进行联系与确认，请勿将本网站作为其官方入口或授权服务窗口。
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">六、联系我们</h2>
            <p>
              如您对本声明有任何疑问，可通过本网站公布的官方 Telegram 客服
              {" "}
              <a
                href="https://t.me/zfxt5"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                @zfxt5
              </a>
              {" "}
              与我们联系。
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
