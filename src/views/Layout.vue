<template>
  <el-container class="layout-container">
    <el-aside width="200px" class="aside">
      <div class="logo">MyCost 记账</div>
      <el-menu :default-active="$route.path" router background-color="#304156" text-color="#bfcbd9" active-text-color="#409EFF">
        <el-menu-item index="/ledger">
          <span>📝 账本录入</span>
        </el-menu-item>
        <el-menu-item index="/statistics">
          <span>📊 统计分析</span>
        </el-menu-item>
        <el-menu-item index="/profile">
          <span>⚙️ 我的设置</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="header">
        <div class="header-right">
          <span>欢迎你，管理员</span>
          <el-button type="danger" link @click="handleLogout" style="margin-left: 20px;">退出登录</el-button>
        </div>
      </el-header>

      <el-main class="main-content">
        <router-view /> </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()

const handleLogout = () => {
  localStorage.removeItem('token') // 清除登录状态
  ElMessage.success('已退出登录')
  router.push('/login')
}
</script>

<style scoped>
.layout-container {
  height: 100vh;
}
.aside {
  background-color: #304156;
}
.logo {
  height: 60px;
  line-height: 60px;
  text-align: center;
  color: #fff;
  font-size: 20px;
  font-weight: bold;
  border-bottom: 1px solid #1f2d3d;
}
.el-menu {
  border-right: none; /* 去掉菜单右侧白边 */
}
.header {
  background-color: #fff;
  box-shadow: 0 1px 4px rgba(0,21,41,0.08);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 20px;
}
.main-content {
  background-color: #f0f2f5;
  padding: 20px;
}
</style>