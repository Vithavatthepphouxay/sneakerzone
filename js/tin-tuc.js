var posts=[
 ["Xu h&#432;&#7899;ng","5 m&#7851;u gi&#224;y ch&#7841;y b&#7897; &#273;&#225;ng mua nh&#7845;t m&#249;a n&#224;y","T&#7893;ng h&#7907;p nh&#7919;ng &#273;&#244;i gi&#224;y nh&#7865;, &#234;m v&#224; b&#7873;n cho ng&#432;&#7901;i m&#7899;i b&#7855;t &#273;&#7847;u.","12/11/2026","tin-giay-chay-bo.jpg"],
 ["H&#432;&#7899;ng d&#7851;n","C&#225;ch ch&#7885;n size gi&#224;y chu&#7849;n khi mua tr&#7921;c tuy&#7871;n","&#272;o ch&#226;n &#273;&#250;ng c&#225;ch &#273;&#7875; kh&#244;ng ph&#7843;i &#273;&#7893;i tr&#7843; nhi&#7873;u l&#7847;n.","08/11/2026","tin-bang-size.jpg"],
 ["B&#7843;o qu&#7843;n","V&#7879; sinh gi&#224;y tr&#7855;ng &#273;&#250;ng c&#225;ch t&#7841;i nh&#224;","Gi&#7919; gi&#224;y s&#225;ng m&#224;u l&#226;u h&#417;n ch&#7881; v&#7899;i v&#224;i b&#432;&#7899;c &#273;&#417;n gi&#7843;n.","03/11/2026","tin-ve-sinh-giay.jpg"],
 ["Khuy&#7871;n m&#227;i","Tu&#7847;n l&#7877; &#432;u &#273;&#227;i: gi&#7843;m &#273;&#7871;n 50% to&#224;n b&#7897; c&#7917;a h&#224;ng","Danh s&#225;ch m&#7851;u gi&#224;y gi&#7843;m s&#226;u v&#224; c&#225;ch mua gi&#225; t&#7889;t.","29/10/2026","tin-sale-50.jpg"],
 ["Xu h&#432;&#7899;ng","Gi&#224;y th&#7875; thao phong c&#225;ch c&#7893; &#273;i&#7875;n tr&#7903; l&#7841;i: n&#234;n ph&#7889;i &#273;&#7891; th&#7871; n&#224;o","G&#7907;i &#253; ph&#7889;i gi&#224;y ki&#7875;u c&#7893; &#273;i&#7875;n v&#7899;i qu&#7847;n b&#242;, qu&#7847;n th&#7875; thao v&#224; v&#225;y.","25/10/2026","tin-sneaker-retro.jpg"],
 ["Th&#7875; thao","L&#7883;ch ch&#7841;y b&#7897; 4 tu&#7847;n cho ng&#432;&#7901;i m&#7899;i","T&#259;ng qu&#227;ng &#273;&#432;&#7901;ng d&#7847;n &#273;&#7875; tr&#225;nh ch&#7845;n th&#432;&#417;ng.","20/10/2026","tin-chay-bo-4-tuan.jpg"]
];
document.getElementById("list").innerHTML=posts.map(function(p){
  return '<div class="news"><div class="img"><img src="images/'+p[4]+'" alt=""></div><div class="b"><span class="chip">'+p[0]+'</span><h3>'+p[1]+'</h3><p>'+p[2]+'</p><time>'+p[3]+'</time></div></div>';
}).join("");
