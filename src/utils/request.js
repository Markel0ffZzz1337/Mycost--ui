import axios from 'axios'

// 创建一个 axios 实例
const request = axios.create({
  // 这里填上我们刚才手敲的后端本地地址
  baseURL: 'http://localhost:8080', 
  timeout: 5000 // 请求超时时间 5 秒
})

// 响应拦截器：直接剥离掉外层的 code 和 message，把真正的数据 data 返回给组件
request.interceptors.response.use(
  response => {
    const res = response.data
    // 如果后端返回的 code 不是 200，说明业务报错了
    if (res.code !== 200) {
      console.error('接口报错：', res.message)
      return Promise.reject(new Error(res.message || 'Error'))
    } else {
      return res.data // 直接返回我们需要的核心数据
    }
  },
  error => {
    console.error('网络请求异常：', error)
    return Promise.reject(error)
  }
)

export default request