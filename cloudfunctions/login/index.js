// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV }) // 使用当前云环境

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()

  return {
    event,
    openid: wxContext.OPENID,
    appid: wxContext.APPID,
    unionid: wxContext.UNIONID,
  }
}

// cloudfunctions/login/index.js
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const openid = wxContext.OPENID

  try {
    // 1. 在 users 表中查找是否有该用户
    const userRes = await db.collection('users').where({
      _openid: openid // 云开发自动生成的字段，对应唯一用户
    }).get()

    let userData = null

    if (userRes.data.length > 0) {
      // 2. 如果是老用户，直接获取数据
      userData = userRes.data[0]
    } else {
      // 3. 如果是新用户，创建记录（默认角色为 'user'）
      const addRes = await db.collection('users').add({
        data: {
          nickname: '新用户', // 默认昵称，后续可更新
          avatar: '/images/default-avatar.png', // 默认头像
          role: 'user', // 默认角色：普通用户
          createTime: db.serverDate()
        }
      })
      userData = { _id: addRes._id, role: 'user', nickname: '新用户' }
    }

    return {
      success: true,
      userInfo: userData
    }

  } catch (e) {
    return { success: false, error: e }
  }
}