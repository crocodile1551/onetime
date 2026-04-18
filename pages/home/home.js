// pages/home/home.js

Page({
  data: {
    hasLogin: false,
    userInfo: {}
  },

  // 模拟普通用户登录
  onLogin() {
    this.setData({
      hasLogin: true,
      userInfo: {
        nickName: "普通用户小张",
        avatarUrl: "https://tdesign.gtimg.com/mobile/demos/avatar1.png",
        role: "user" // 注意这里 role 是 user
      }
    })
  },

  // 模拟管理员登录（专门用来测试）
  onLoginAsAdmin() {
    this.setData({
      hasLogin: true,
      userInfo: {
        nickName: "管理员老王",
        avatarUrl: "https://tdesign.gtimg.com/mobile/demos/avatar1.png",
        role: "admin" // 注意这里 role 是 admin
      }
    })
  },

  // 退出登录
  onLogout() {
    this.setData({
      hasLogin: false,
      userInfo: {}
    })
  },

  // 管理员点击跳转（目前还没做后台页面，先弹个窗）
  goToAdminPage() {
    wx.showToast({
      title: '进入后台...',
      icon: 'none'
    })
    // 以后这里会写：wx.navigateTo({ url: '/pages/admin/admin' })
  }
});