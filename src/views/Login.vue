<template>
  <div class="login-container">
    <el-card class="login-box">
      <h2 style="text-align: center; color: #409EFF;">MyCost 登录</h2>
      <el-form :model="form" label-width="60px">
        <el-form-item label="账号">
          <el-input v-model="form.username" placeholder="请输入账号 (随便输)" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" placeholder="请输入密码" show-password />
        </el-form-item>
        <el-button type="primary" style="width: 100%; margin-top: 10px;" @click="handleLogin">
          登 录
        </el-button>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()
const form = ref({ username: '', password: '' })

const handleLogin = () => {
  if (form.value.username && form.value.password) {
    // 模拟登录成功，存入假 token
    localStorage.setItem('token', 'mock_token_12345')
    ElMessage.success('登录成功！')
    router.push('/') // 跳到主界面
  } else {
    ElMessage.warning('请输入账号和密码！')
  }
}
</script>

<style scoped>
.login-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f0f2f5;
}
.login-box {
  width: 400px;
  padding: 20px;
  border-radius: 10px;
}
</style>