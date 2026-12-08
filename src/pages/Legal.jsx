import { SITE } from '../data'

export function Legal() {
  return (
    <section className="section page narrow">
      <h1>法律声明</h1>
      <p>
        本站展示 LOKADA 的业务介绍与案例。页面文字、版式和商标归 LOKADA 所有。未经许可，不得把本站内容用于其他商业网站。
      </p>
    </section>
  )
}

export function Privacy() {
  return (
    <section className="section page narrow">
      <h1>隐私政策</h1>
      <p>
        本站不设置会员登录，也不在页面上收集账号。通过电话或邮箱联系我们时，我们只把这些信息用于回复你的业务咨询。
      </p>
    </section>
  )
}

export function Contact() {
  return (
    <section className="section page narrow">
      <h1>联系我们</h1>
      <p>
        电话 <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>
      </p>
      <p>
        邮箱 <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>
    </section>
  )
}
