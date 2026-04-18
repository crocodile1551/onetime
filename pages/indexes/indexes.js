Page({
    toBase() {
        wx.navigateTo({ url: '/pages/indexes/base/index' });
    },
    toCustom() {
        wx.navigateTo({ url: '/pages/indexes/custom/index' });
    },
});

// pages/index/index.js
Page({
  data: {
    userInfo: null,
    isAdmin: false
  },

  onLoad() {
    this.handleLogin()
  },

  async handleLogin() {
    // 调用云函数
    const res = await wx.cloud.callFunction({
      name: 'login'
    })

    if (res.result.success) {
      const user = res.result.userInfo

      // 判断角色
      const isAdmin = user.role === 'admin'

      this.setData({
        userInfo: user,
        isAdmin: isAdmin
      })

      if (isAdmin) {
        console.log('欢迎管理员')
        // 跳转管理员页面或显示管理员按钮
      } else {
        console.log('欢迎普通用户')
      }
    }
  }
})
