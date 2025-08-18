import React from "react";
import lang from './lang.png'
import github from './git.png'
import discord from './discord.png'
import twit from "./twitter.png"
import google from './google.jpg'
import './Footer.css'

const Footer = () => {
  return (
    <div className="container-footer">
      <div className="footer">
        <div className="lang">
          <img src={lang} alt="" />
          <h3>English</h3>
        </div>
        <div className="social">
          <a href="https://github.com/flashdesk"><img src={github} alt="" /></a>
          <a href="https://discord.gg/flashdesk"><img src={discord} alt="" /></a>
          <a href="https://x.com/i/flow/login?lang=en"><img src={twit} alt="" /></a>
          <a href="https://google.com"><img src={google} alt="" /></a>
        </div>
        <div className="contact">
          <p>flashdesk@flashdesk.com</p>
          <p>flashdeskpwa.gmail.com</p>
          <p>Contact No. : 8897878585</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
