<script setup lang="ts">
const base = import.meta.env.BASE_URL
</script>

<template>
  <div class="about-page">
    <div class="container">
      <header class="page-header">
        <h1 class="page-header__title">关于本站</h1>
      </header>

      <div class="about-content">
        <section class="about-section">
          <h2>关于这个站点</h2>
          <p>
            本站是我的个人项目展示站，记录从 2020 年入行以来经历过的项目、
            用过的技术栈、以及在每个阶段的成长和思考。
          </p>
          <p>
            从教育 G 端后台到 H5、微信小程序、App 配套页面，从业务开发到前端基建、
            权限认证、安全整改和数据看板，这里是我以 Vue 为主线的完整前端成长轨迹。
          </p>
        </section>

        <section class="about-section">
          <h2>关于我</h2>
          <div class="host-card">
            <img class="host-card__avatar" :src="`${base}user_img.jpg`" alt="Free 的头像" />
            <div class="host-card__info">
              <h3>Free</h3>
              <p class="host-card__role">6年经验前端开发工程师 / 华北电力大学 · 计算机科学与技术</p>
              <p class="host-card__bio">
                近三年深耕教育 G 端业务，主要服务教育局、学校管理侧和教师研修场景，
                覆盖 Web 管理端、H5、微信小程序、App 配套页面。
                熟练 Vue2/Vue3、Pinia、Vuex、Vue-Router、TypeScript，也有 React、Umi、Uniapp 项目经验。
                擅长从 0 到 1 搭建项目、RBAC 权限、SSO/CA 统一认证、公共组件封装、ECharts 数据看板、
                多端兼容适配、安全合规整改和线上问题闭环。
              </p>
            </div>
          </div>
        </section>

        <section class="about-section">
          <h2>工作经历</h2>
          <ul class="timeline">
            <li class="timeline__item">
              <span class="timeline__date">2023.09 - 2026.07</span>
              <span class="timeline__company">北京尚睿通教育科技股份有限公司 · 教育 G 端业务线</span>
              <span class="timeline__desc">负责教师研修网、京学通、少年宫、十三中、小学综素、学籍、京小壮、班超等 8 条产品线，支撑 20+ 大版本上线，闭环工单和紧急 bug 120+</span>
            </li>
            <li class="timeline__item">
              <span class="timeline__date">2021.07 - 2023.09</span>
              <span class="timeline__company">美术宝 · 艺术教育</span>
              <span class="timeline__desc">负责投诉中心、音乐宝1v1、ART SHOW小程序等项目开发</span>
            </li>
            <li class="timeline__item">
              <span class="timeline__date">2020.06 - 2021.07</span>
              <span class="timeline__company">你好现在（北京）科技股份有限公司</span>
              <span class="timeline__desc">负责账户宝、梵星网、缓流科技官网、跨境商户等项目开发</span>
            </li>
          </ul>
        </section>

        <section class="about-section">
          <h2>成长复盘</h2>
          <ul class="timeline">
            <li class="timeline__item timeline__item--current">
              <span class="timeline__date">2025 - 至今</span>
              <span class="timeline__company">前端 Owner 阶段</span>
              <span class="timeline__desc">担任小学综素前端主 Owner，统筹项目架构、团队协作、权限体系、公共组件和 AI Coding 实践。</span>
            </li>
            <li class="timeline__item">
              <span class="timeline__date">2023 - 2025</span>
              <span class="timeline__company">教育 G 端深耕阶段</span>
              <span class="timeline__desc">回归 Vue 生态，负责教师研修网、京学通、少年宫等多个教育类项目，沉淀多端登录态、CA 认证和数据看板经验。</span>
            </li>
            <li class="timeline__item">
              <span class="timeline__date">2021 - 2023</span>
              <span class="timeline__company">独立负责模块阶段</span>
              <span class="timeline__desc">在美术宝独立负责投诉中心、音乐宝 1v1、ART SHOW 小程序等模块，接触 React + Umi 并拓展跨框架视野。</span>
            </li>
            <li class="timeline__item">
              <span class="timeline__date">2020 - 2021</span>
              <span class="timeline__company">业务开发基础阶段</span>
              <span class="timeline__desc">从 Vue 后台页面、CRM 系统、官网和跨境商户系统起步，建立组件化、权限管理、数据可视化和项目交付基础。</span>
            </li>
          </ul>
          <ul class="achievement-list">
            <li>第一次独立搭建缓流科技官网，建立从需求、架构、开发到上线的全局视角。</li>
            <li>持续沉淀 CI/CD、公共组件、权限认证和多端适配能力，把重复问题收敛成可复用方案。</li>
            <li>从单模块开发逐步转向前端 Owner，更关注方案设计、质量闭环和团队协作效率。</li>
          </ul>
        </section>

        <section class="about-section">
          <h2>专业技能</h2>
          <div class="skills">
            <span class="skill-tag">Vue</span>
            <span class="skill-tag">Vue3</span>
            <span class="skill-tag">Pinia</span>
            <span class="skill-tag">React</span>
            <span class="skill-tag">TypeScript</span>
            <span class="skill-tag">Uniapp</span>
            <span class="skill-tag">Element-UI</span>
            <span class="skill-tag">Element Plus</span>
            <span class="skill-tag">Antd</span>
            <span class="skill-tag">ECharts</span>
            <span class="skill-tag">SSO/CA认证</span>
            <span class="skill-tag">RBAC权限</span>
            <span class="skill-tag">Webpack</span>
            <span class="skill-tag">Git</span>
            <span class="skill-tag">CI/CD</span>
            <span class="skill-tag">Node.js</span>
            <span class="skill-tag">Express/Koa</span>
            <span class="skill-tag">RESTful API</span>
            <span class="skill-tag">MySQL</span>
            <span class="skill-tag">Redis</span>
            <span class="skill-tag">JWT/OAuth2</span>
            <span class="skill-tag">Nginx</span>
            <span class="skill-tag">PM2</span>
            <span class="skill-tag">Linux部署</span>
            <span class="skill-tag">Docker</span>
            <span class="skill-tag">AI Coding</span>
          </div>
        </section>

        <section class="about-section">
          <h2>服务端实践</h2>
          <ul class="achievement-list">
            <li>独立交付本站内容 API：Express + SQLite 数据建模、RESTful 接口设计、统一错误处理与接口自动化测试（详见「Node 实战」项目条目）。</li>
            <li>CA-OAuth2 统一认证：用 Redis 缓存权限树与登录态，设计 token 刷新策略，保障 Web/H5/小程序/App 多端登录链路稳定。</li>
            <li>参与 Nginx/PM2 部署与 CI/CD 自动化建设，具备「前端 + 接口 + 鉴权 + 部署」业务链路的独立交付能力。</li>
          </ul>
        </section>

        <section class="about-section">
          <h2>核心成果</h2>
          <ul class="achievement-list">
            <li>三年并行支撑 8 条教育 G 端产品线，20+ 大版本按期上线，零重大线上事故。</li>
            <li>累计闭环线上工单、紧急 bug 120+，平均修复周期小于 24 小时。</li>
            <li>抽离上传、分页、SVG、表格、表单、审批步骤等公共组件，业务组件复用率提升约 80%。</li>
            <li>完成书香燕京、京学通、少年宫三端用户行为埋点和运营数据看板，支持 PV/UV、活动参与量和明细导出。</li>
            <li>完成政务系统渗透测试整改，落地身份证脱敏、链接加密、接口鉴权加固等安全合规能力。</li>
          </ul>
        </section>

        <section class="about-section">
          <h2>联系方式</h2>
          <ul class="contact-list">
            <li>掘金：juejin.cn/user/3069492197867197/posts</li>
            <li>CSDN：blog.csdn.net/weixin_46605745</li>
            <li>邮箱：xu15201130897@163.com</li>
          </ul>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about-page {
  padding: 40px 0;
}

.page-header {
  margin-bottom: 40px;
}

.page-header__title {
  font-size: 32px;
  font-weight: 800;
}

.about-content {
  max-width: 700px;
}

.about-section {
  margin-bottom: 40px;
}

.about-section h2 {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 16px;
  color: var(--color-text);
}

.about-section p {
  font-size: 15px;
  color: var(--color-text-secondary);
  line-height: 1.8;
  margin-bottom: 12px;
}

.host-card {
  display: flex;
  gap: 20px;
  padding: 24px;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
}

.host-card__avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--color-primary-bg);
  flex-shrink: 0;
}

.host-card__info h3 {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 4px;
}

.host-card__role {
  font-size: 13px;
  color: var(--color-primary) !important;
  margin-bottom: 8px !important;
}

.host-card__bio {
  font-size: 14px !important;
}

.contact-list {
  list-style: none;
  padding: 0;
}

.contact-list li,
.achievement-list li {
  font-size: 14px;
  color: var(--color-text-secondary);
  padding: 8px 0;
  border-bottom: 1px solid var(--color-border-light);
}

.achievement-list {
  padding-left: 18px;
}

.timeline {
  list-style: none;
  padding: 0;
  position: relative;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 6px;
  top: 8px;
  bottom: 8px;
  width: 2px;
  background: var(--color-border-light);
}

.timeline__item {
  position: relative;
  padding-left: 28px;
  padding-bottom: 24px;
}

.timeline__item::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 6px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-text-secondary);
  border: 2px solid var(--color-bg);
}

.timeline__item--current::before {
  background: var(--color-primary);
  box-shadow: 0 0 0 4px var(--color-primary-bg);
}

.timeline__date {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: 4px;
}

.timeline__company {
  display: block;
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 4px;
}

.timeline__desc {
  display: block;
  font-size: 13px;
  color: var(--color-text-secondary);
  line-height: 1.6;
}

.skills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.skill-tag {
  display: inline-block;
  padding: 6px 16px;
  background: var(--color-primary-bg);
  color: var(--color-primary);
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
}

@media (max-width: 640px) {
  .host-card {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}
</style>
