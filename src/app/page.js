'use client'

import { useState } from "react";

const pageList = [
  {
    job: "Full Stack Web Developer",
    name: "TOMMY",
    time: "December 2015 - Present",
    text1: "Tote bag sartorial mlkshk air plant vinyl banjo lumbersexual poke leggings offal cold-pressed brunch neutra. Hammock photo booth live-edge disrupt.",
    text2: "Post-ironic selvage chambray sartorial freegan meditation. Chambray chartreuse kombucha meditation, man bun four dollar toast street art cloud bread live-edge heirloom.",
    text3: "Butcher drinking vinegar franzen authentic messenger bag copper mug food truck taxidermy. Mumblecore lomo echo park readymade iPhone migas single-origin coffee franzen cloud bread tilde vegan flexitarian.",
  },
  {
    job: "Front-End Engineer",
    name: "BIGDROP",
    time: "May 2015 - December 2015",
    text1: "Hashtag drinking vinegar scenester mumblecore snackwave four dollar toast, lumbersexual XOXO. Cardigan church-key pabst, biodiesel vexillologist viral squid.",
    text2: "Franzen af pitchfork, mumblecore try-hard kogi XOXO roof party la croix cardigan neutra retro tattooed copper mug. Meditation lomo biodiesel scenester",
    text3: "Fam VHS enamel pin try-hard echo park raw denim unicorn fanny pack vape authentic. Helvetica fixie church-key, small batch jianbing messenger bag scenester +1",
  },
  {
    job: "Engineering Intern",
    name: "CUKER",
    time: "May 2014 - September 2015",
    text1: "I'm baby woke mumblecore stumptown enamel pin. Snackwave prism pork belly, blog vape four loko sriracha messenger bag jean shorts DIY bushwick VHS. Banjo post-ironic hella af, palo santo craft beer gluten-free.",
    text2: "YOLO drinking vinegar chambray pok pok selfies quinoa kinfolk pitchfork street art la croix unicorn DIY. Woke offal jianbing venmo tote bag, palo santo subway tile slow-carb post-ironic pug ugh taxidermy squid.",
    text3: "Pour-over glossier chambray umami 3 wolf moon. Iceland kale chips asymmetrical craft beer actually forage, biodiesel tattooed fingerstache. Pork belly lomo man braid, portland pitchfork locavore man bun prism.",
  }
]

export default function Home() {

  const [displayItem, setDisplayItem] = useState(pageList[0]);

  const showFirst = () => {
    setDisplayItem(pageList[0]);
  };

  const showSecond = () => {
    setDisplayItem(pageList[1])
  }

  const showThird = () => {
    setDisplayItem(pageList[2])
  }

  return (
    <div className="flex m-30">
      <div className="flex w-50 text-[13px] gap-5 tracking-wider flex-col">
        <button onClick={showFirst} className="hover:border-l-2 cursor-pointer">TOMMY</button>
        <button onClick={showSecond} className="hover:border-l-2 cursor-pointer">BIGDROP</button>
        <button onClick={showThird} className="hover:border-l-2 cursor-pointer">CUKER</button>
      </div>
      <section className="ml-10 w-214">
        <h1 className="text-3xl tracking-wider font-normal">{displayItem.job}</h1>
        <h2 className="font-extralight py-1 px-3 tracking-wider my-3 bg-gray-300 rounded-sm text-sm w-fit">{displayItem.name}</h2>
        <p className="text-gray-500 mb-8 tracking-widest text-sm">{displayItem.time}</p>
        <ul className="">
          <li className="flex gap-5 mb-5 items-center"> <img className="w-4 h-3" src="/icon.png" alt="" />{displayItem.text1}</li>
          <li className="flex gap-5 mb-5 items-center"> <img className="w-4 h-3" src="/icon.png" alt="" />{displayItem.text2}</li>
          <li className="flex gap-5 mb-5 items-center"> <img className="w-4 h-3" src="/icon.png" alt="" />{displayItem.text3}</li> 
        </ul>
      </section>
    </div>
  );
}
