import React from 'react'
import './WechatGuide.less'
import AvatorImg from '../../../assets/images/avator.png'

const WechatGuide: React.FC = () => {
  return (
    <div className="wechat-guide">
      <div className="wechat-content">
        <div className="wechat-icon">
          <img className="w-10 h-10" src={AvatorImg} alt="avator" />
        </div>
        <div className="wechat-text">
          <span className="title">添加微信</span>
          <span className="number">jl643546122</span>
        </div>
        <div className="wechat-arrow"></div>
      </div>
    </div>
  )
}

export default WechatGuide
