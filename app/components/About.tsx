import classNames from "classnames";
import Image from "next/image";
import { useRouter } from "next/router";
import { useCallback, useContext, useRef } from "react";
import { ROUTER } from "../constants/route";
import AppContext from "../contexts/AppContext";
import { routeActions, TRoute } from "../features/route/routeSlice";
import { useAppDispatch } from "../hooks/common";
import { useHeightBaseOnWidth } from "../hooks/useBgImage";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import { Button } from "./bases/Button";
import DefaultLayoutTitleComponent from "./commons/DefaultLayoutTitleComponent";
import Footer from "./commons/Footer";
import ItemWithBgImageComponent from "./commons/ItemWithBgImageComponent";
import SocialNew from "./commons/SocialNew";
import StayInformed from "./commons/StayInformed";
import SiteWhiteLogo from "./icons/SiteWhiteLogo";
import { getTokenIcon, getTokenName } from "../utils/common";

const About = () => {
  const { lang } = useContext(AppContext).state;
  const listEntertainment = ["Webtoons", "Musics", "Web novels", "Animations"];
  const listEducation = ["E-book", " Audio books", "Interactive contents", "Educational video"];
  const listDigital = ["Digital streaming contents", "Self creation contents"];
  const listMyNftStep = ["Mint & Trade", "Enjoy Digital Content", "Earn Tokens"];
  const listRoadMap = [
    {
      year: "2023",
      data: [
        {
          title: "1Q",
          value: [
            {
              key: "BIZ",
              name: "Genesis Minting Items",
            },
            {
              key: "DEV",
              name: "Swap Development",
            },
          ],
        },
        {
          title: "2Q",
          value: [
            {
              key: "BIZ",
              name: "Whitepaper 1.0 Release",
            },
            {
              key: "BIZ",
              name: "Beta service Launching",
            },
            {
              key: "DEV",
              name: "Wallet Development",
            },
          ],
        },
        {
          title: "3Q",
          value: [
            {
              key: "BIZ",
              name: "Global Partnership",
            },
            {
              key: "DEV",
              name: "Treasury Pool Development",
            },
          ],
        },
        {
          title: "4Q",
          value: [
            {
              key: "BIZ",
              name: "Market Adoption",
            },
            {
              key: "DEV",
              name: "Staking Development",
            },
          ],
        },
      ],
    },
    {
      year: "2024",
      data: [
        {
          title: "1H",
          value: [
            {
              key: "BIZ",
              name: "Multichain Expansion",
            },
            {
              key: "DEV",
              name: "Bridge Development",
            },
          ],
        },
        {
          title: "2H",
          value: [
            {
              key: "BIZ",
              name: "Service Provider Onboarding",
            },
            {
              key: "DEV",
              name: "System Upgrade(UI, UX, etc)",
            },
            {
              key: "DEV",
              name: "AI Tool Development",
            },
          ],
        },
      ],
    },
    {
      year: "2025",
      data: [
        {
          title: "1H",
          value: [
            {
              key: "BIZ",
              name: "Launching AI Toons",
            },
            {
              key: "BIZ",
              name: "Launching Items",
            },
            {
              key: "DEV",
              name: "DAO Development",
            },
          ],
        },
        {
          title: "2H",
          value: [
            {
              key: "BIZ",
              name: "Global Promotion",
            },
            {
              key: "DEV",
              name: "App(Android, IOS) Developement",
            },
          ],
        },
      ],
    },
  ];
  const listItems = [
    {
      image: "/images/Hat.png",
      title: "0235S",
      priceAmount: "80",
      priceToken: "1",
      bonus: "+2 Memory",
      name: "Hat",
      description:
        "Depending on the type of hat, it increases the Memory stat by the set stat associated with the particular hat.",
    },
    {
      image: "/images/Glasses.png",
      title: "167S",
      priceAmount: "70",
      priceToken: "1",
      bonus: "+1 Focus",
      name: "Glasses",
      description:
        "Depending on the type of glasses, it increases the Focus stat by the set stat associated with the particular glasses.",
    },
    {
      image: "/images/Medicine.png",
      title: "16728",
      priceAmount: "10",
      priceToken: "1",
      bonus: "+2 Endurance",
      name: "Medicine",
      description:
        "Depending on the type of medicine, it increases the Endurance stat by the set stat associated with the particular medicine.",
    },
    {
      image: "/images/Ring.png",
      title: "139496S",
      priceAmount: "1000",
      priceToken: "1",
      bonus: "+2 Luck",
      name: "Ring",
      description:
        "Depending on the type of ring, it increases the Luck stat by the set stat associated with the particular ring.",
    },
  ];
  const listBadges = [
    {
      image: "/images/badges-1.png",
      title: "Badge A",
      priceAmount: "10",
      priceToken: "1",
      benefit: "20% Bonus Daily earning",
      name: "Daily earning",
      description:
        "A feature that increases the maximum earning amount per day by the amount of the specified badge.",
    },
    {
      image: "/images/badges-2.png",
      title: "Badge A",
      priceAmount: "10",
      priceToken: "1",
      benefit: "20% Bonus Episodes limit",
      name: "Episodes limit",
      description:
        "A function that increases the maximum number of episodes that can be received per day by the amount of the specified badge.",
    },
  ];
  const refEntertainment = useRef(null);
  const [isMobile] = useWindowResizeMobile(1024);
  const [heightRoadmap] = useHeightBaseOnWidth(1440 / 1074);
  const [heightEntertainment] = useHeightBaseOnWidth(1, refEntertainment);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const cloudfront = process.env.NEXT_PUBLIC_CLOUDFRONT_URL;

  const renderDescription = useCallback((title: string) => {
    switch (title) {
      case "MyCharacters":
        return (
          <div className="text-[20px] leading-[26px] lg:text-[28px] lg:leading-[36.4px] font-[600]">
            <div>The Enjoy-and-Earn concept allows users to earn rewards</div>
            <div>while consuming digital content on various platforms. </div>
            <div>TOO3 plans to introduce this mechanism across its different models.</div>
          </div>
        );
    }
  }, []);

  const handleRedirectToEnjoyAndEarn = useCallback(() => {
    const enjoyPage = ROUTER.WEBTOON;
    dispatch(routeActions.setRoute(enjoyPage as TRoute));
    router.push(enjoyPage);
  }, [dispatch, router]);

  return (
    <>
      <div
        style={{
          backgroundImage: `url(${cloudfront}/images/main-theme-about-2800.png)`,
        }}
        className="w-full bg-cover bg-no-repeat bg-center relative pt-[75px] xl:pt-[175px] pb-[65px] xl:h-[949px] lg:pb-[105px] "
      >
        <div className="text-center relative w-full xl:w-[1200px] mx-auto">
          <div className="relative w-[80%] xl:w-[930px] mx-auto min-h-[128px] max-h-[381px] h-[26vw] xl:h-[381px] max-w-[930px] px-[24px]">
            <Image
              src={`${cloudfront}/images/TOO3-banner.png`}
              // width={isMobile ? "333" : "1200"}
              // height={isMobile ? "96" : "330"}
              layout="fill"
              alt="TOO3"
            />
          </div>
          {/* <div className="absolute right-[23px] top-[-15px] xl:right-0  xl:top-[-30px]">
                        <Image
                            src={`${cloudfront}/images/star-icon.png`}
                            width={isMobile ? 82 : 218}
                            height={isMobile ? 27 : 71}
                            alt="star"
                        />
                    </div> */}
        </div>
        <div className="px-[20px] mt-6 lg:mt-[41px] lg:px-0 relative flex flex-col gap-[42px]">
          <div className="text-white text-center text-[20px] lg:text-[50px] leading-[24px] lg:leading-[60px] relative z-[1] font-[700]">
            <div>{lang["about/intro-1"]}</div>
            <div>{lang["about/intro-2"]}</div>
          </div>
          <div className="flex justify-center">
            <Button
              onClick={() => handleRedirectToEnjoyAndEarn()}
              className="uppercase btn-primary bg-black w-[410px] text-white !py-[21px] xl:!py-[26px] relative text-[20px] leading-[20px] hover:bg-black"
            >
              {lang["about/intro-btn"]}
            </Button>
          </div>
          <SocialNew customFill="!fill-[#000]" />
        </div>
        <div
          style={{
            backgroundImage: `url(${cloudfront}/images/po-play-half.svg)`,
          }}
          className="absolute w-[153px] h-[135px] bg-cover lg:bg-contain lg:w-[342px] lg:h-[301px] z-[2] bottom-[-85px] lg:bottom-[-185px] right-[5%]"
        ></div>
      </div>

      <div
        style={{
          backgroundImage: `url(${cloudfront}/images/about/about${isMobile ? "-sm" : ""}.png)`,
        }}
        className="w-full bg-cover max-h-[1464px] lg:h-auto relative text-white pt-[96px] lg:pt-[154px] lg:px-[5%] 3xl:px-[160px] pb-[120px] flex flex-col gap-[55px] lg:gap-[258px]"
      >
        <div className="px-[20px] lg:px-0 text-center lg:text-left">
          <div className="w-full h-[75px] lg:w-[400px] lg:h-[158px] relative flex justify-center lg:justify-start">
            <SiteWhiteLogo />
          </div>
          <div className="mt-[15px] lg:mt-[40px] text-[#FFFFFFF2]">
            <div className="hidden lg:block mb-[20px] lg:text-[30px] lg:leading-[39px] font-[600]">
              <div>TOO3 is a Web 3.0 digital content platform</div>
              <div>based on blockchain technology</div>
            </div>
            <div className="block lg:hidden mb-[20px] text-[20px] leading-[26px] font-[600]">
              TOO3 is a Web 3.0 digital content platform based on blockchain technology
            </div>
            <div className="hidden lg:block text-[18px] leading-[27px]">
              <div>The TOO3 platform provides a reward ecosystem</div>
              <div>for digital content creators and consumers,</div>
              <div>with the goal of building a decentralized digital content market.</div>
            </div>
            <div className="block lg:hidden text-[14px] leading-[21px]">
              The TOO3 platform provides a reward ecosystem for digital content creators and
              consumers, with the goal of building a decentralized digital content market.
            </div>
          </div>
        </div>
        <div className="mx-[20px] lg:mx-0 text-center lg:text-left">
          <div className="flex flex-col items-end justify-center">
            <div className="lg:mt-[60px] text-[#FFFFFFF2] 5xl:pr-[130px]">
              <div className="hidden lg:block mb-[20px] text-[30px] leading-[39px]">
                <div>The TOO3 team classifies the broad digital</div>
                <div>content market into the following three areas,</div>
              </div>
              <div className="block lg:hidden text-[20px] leading-[26px] font-[600] mb-[20px]">
                The TOO3 team classifies the broad digital content market into the following three
                areas,
              </div>
              <div className="hidden lg:block text-[18px] leading-[27px]">
                <div>
                  which represent the most suitable service range for the TOO3 platform to be
                  applied.
                </div>
                <div>
                  Users can consume the following digital content through the TOO3 platform.
                </div>
              </div>
              <div className="block lg:hidden text-[14px] leading-[21px]">
                which represent the most suitable service range for the TOO3 platform to be applied.
                Users can consume the following digital content through the TOO3 platform.
              </div>
            </div>
          </div>
          <div className="block w-fit lg:w-auto mx-auto lg:mx-0 lg:flex flex-col lg:flex-row lg:gap-[35px] items-center mt-[36px] lg:mt-[60px] justify-center">
            <div
              ref={refEntertainment}
              style={{
                height: isMobile ? "" : heightEntertainment,
              }}
              className="red-circle-about-mb lg:red-circle-about w-[250px] h-[250px] lg:w-full lg:max-w-[300px] 3xl:max-w-[350px] 3xl:max-h-[350px] flex-1 lg:h-[300px] 3xl:w-[350px] 3xl:h-[350px] flex flex-col text-center gap-[16px] justify-center"
            >
              <div className="text-[24px] leading-[30px] lg:text-[26px] lg:leading-[32.76px] font-[500]">
                Entertainment
              </div>
              <ul className="text-[16px] leading-[24px] lg:text-[18px] lg:leading-[27px] text-left list-disc pl-[75px] 3xl:pl-[130px]">
                {listEntertainment.map((entertainment, index) => (
                  <li key={index}>{entertainment}</li>
                ))}
              </ul>
            </div>
            <ItemWithBgImageComponent
              bg={`url(${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/Sphere-Black-Matte.svg)`}
              percent={1}
              customClass="max-w-[250px] max-h-[250px] flex-1 lg:max-w-[300px] lg:max-h-[300px] 3xl:max-w-[350px] 3xl:max-h-[350px] flex"
            >
              <div className="flex flex-col justify-center text-center gap-[16px] w-full">
                <div className="text-[24px] leading-[30px] lg:text-[26px] lg:leading-[32.76px] font-[500]">
                  Education
                </div>
                <ul className="text-[16px] leading-[24px] lg:text-[18px] lg:leading-[27px] text-left list-disc pl-[75px] lg:pl-[90px] 3xl:pl-[120px]">
                  {listEducation.map((listEducation, index) => (
                    <li key={index}>{listEducation}</li>
                  ))}
                </ul>
              </div>
            </ItemWithBgImageComponent>
            <ItemWithBgImageComponent
              bg={`url(${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/Sphere-Black-Matte.svg)`}
              percent={1}
              customClass="max-w-[250px] max-h-[250px] flex items-center justify-center flex-1 lg:max-w-[300px] lg:max-h-[300px] 3xl:max-w-[350px] 3xl:max-h-[350px]"
            >
              <div className="flex flex-col text-center gap-[16px]">
                <div className="text-[24px] leading-[30px] lg:text-[26px] lg:leading-[32.76px] font-[500]">
                  Digital Streaming
                </div>
                <ul className="text-[16px] leading-[24px] lg:text-[18px] lg:leading-[27px] text-left list-disc pl-[45px] lg:pl-[35px] 3xl:pl-[40px]">
                  {listDigital.map((digital, index) => (
                    <li key={index}>{digital}</li>
                  ))}
                </ul>
              </div>
            </ItemWithBgImageComponent>
          </div>
        </div>
      </div>

      <DefaultLayoutTitleComponent
        title="My Characters"
        bg="bg-[#EE312F]"
        description={renderDescription("MyCharacters")}
      >
        <div className="flex flex-col lg:flex-row justify-around gap-[100px] lg:gap-0 mt-[100px]">
          {listMyNftStep.map((ele, index) => (
            <div key={ele} className="flex flex-col 2xl:flex-row  gap-[12px] items-center">
              <div className="rounded-[50%] bg-[#000] w-[60px] h-[60px] 2xl:w-[80px] 2xl:h-[80px] text-center text-white px-[10px] py-[22.5px] 2xl:px-[11.5px] 2xl:py-[28.5px] text-[12px] leading-[15px] 2xl:text-[18px] 2xl:leading-[23px] font-[600]">
                {`STEP ${index + 1}`}
              </div>
              <div className="text-[30px] font-[700] leading-[38px] 2xl:w-[50%]">{ele}</div>
              {index === 0 && (
                <div
                  className="2xl:hidden rounded-[50%] bg-[#000] w-[335px] h-[335px] lg:w-[300px] lg:h-[300px] 2xl:w-[335px] 2xl:h-[335px] border-[1px] border-[#EE312F] mt-[18px]"
                  style={{
                    boxShadow: "0px 0px 100px #3F0100",
                  }}
                >
                  <div
                    style={{
                      backgroundImage: `url(${cloudfront}/images/card-pc.png)`,
                    }}
                    className="bg-cover bg-no-repeat w-[327px] h-[334px] lg:w-[300px] lg:h-[307px] 2xl:w-[327px] 2xl:h-[334px]"
                  ></div>
                </div>
              )}
              {index === 1 && (
                <div
                  className="2xl:hidden  rounded-[50%] bg-[#000] w-[335px] h-[335px] lg:w-[300px] lg:h-[300px] 2xl:w-[335px] 2xl:h-[335px] border-[1px] border-[#EE312F] mt-[18px]"
                  style={{
                    boxShadow: "0px 0px 100px #3F0100",
                  }}
                >
                  <div
                    style={{
                      backgroundImage: `url(${cloudfront}/images/about/card-2.png)`,
                    }}
                    className="bg-cover bg-no-repeat w-[319px] h-[389px] lg:w-[300px] lg:h-[370px] 2xl:w-[319px] 2xl:h-[389px]"
                  ></div>
                </div>
              )}
              {index === 2 && (
                <div className="2xl:hidden yellow-circle-about w-[335px] h-[335px] lg:w-[300px] lg:h-[300px] 2xl:w-[335px] 2xl:h-[335px] flex items-center justify-center mt-[18px]">
                  <div
                    style={{
                      backgroundImage: `url(${cloudfront}/images/token/EP.png)`,
                    }}
                    className="bg-cover bg-no-repeat w-[180px] h-[170px] lg:w-[160px] lg:h-[150px] 2xl:w-[180px] 2xl:h-[155px]"
                  ></div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="hidden 2xl:flex gap-[28px] mt-[60px] justify-around">
          <div
            className="rounded-[50%] bg-[#000] w-[400px] h-[400px] border-[1px] border-[#EE312F]"
            style={{
              boxShadow: "0px 0px 100px #3F0100",
            }}
          >
            <div
              style={{
                backgroundImage: `url(${cloudfront}/images/card-pc.png)`,
              }}
              className="bg-cover bg-no-repeat w-[391px] h-[398px]"
            ></div>
          </div>
          <div
            className="rounded-[50%] bg-[#000] w-[400px] h-[400px] border-[1px] border-[#EE312F]"
            style={{
              boxShadow: "0px 0px 100px #3F0100",
            }}
          >
            <div
              style={{
                backgroundImage: `url(${cloudfront}/images/about/card-2.png)`,
              }}
              className="bg-cover bg-no-repeat w-[410px] h-[516px]"
            ></div>
          </div>
          <div className="yellow-circle-about w-[400px] h-[400px] flex items-center justify-center">
            <div
              style={{
                backgroundImage: `url(${cloudfront}/images/token/EP.png)`,
              }}
              className="bg-cover bg-no-repeat w-[200px] h-[196px]"
            ></div>
          </div>
        </div>

        <div className="mt-[45px] lg:mt-[120px] 2xl:mt-[177px]">
          <div className="flex flex-col items-center gap-[30px] justify-center">
            <Button
              onClick={() => handleRedirectToEnjoyAndEarn()}
              className="uppercase w-[100%] lg:w-[410px] bg-[#000] text-white !py-[26px] relative text-[20px] leading-[20px]"
            >
              {lang["about/intro-btn"]}
            </Button>
          </div>
        </div>
      </DefaultLayoutTitleComponent>

      <div className="bg-[#090909] lg:bg-Character bg-contain bg-right bg-no-repeat pb-[100px] 2xl:pb-[160px] px-[20px] lg:px-[120px] 4xl:px-[180px] pt-[60px] 4xl:pt-[132px] max-h-[1263px] 2xl:max-h-[842px] flex justify-between">
        <div className="w-full lg:w-[50%] 2xl:w-[42%] 5xl:w-[30%] text-left">
          <div className="text-[#EE312F] text-center lg:text-left">
            <div className="text-[44px] leading-[44px] lg:text-[65px] lg:leading-[65px] font-[900] mb-[40px]">
              Character
            </div>
            <div className="text-[20px] leading-[26px] lg:text-[28px] lg:leading-[36px] font-[600] mb-[30px] lg:mb-[45px]">
              Leveraging popular IPs, TOO3 utilizes them to create characters with unique
              backgrounds.
            </div>
          </div>
          <div className="flex lg:hidden items-center justify-center mb-[30px]">
            <Image
              src={`${cloudfront}/images/card-character-mb.png`}
              width={380}
              height={552}
              alt="character"
            />
          </div>
          <ul className="text-[18px] leading-[27px] text-white flex flex-col gap-[20px] list-disc ml-[25px]">
            <li>Token rewards are based on the characters’ scarcity, level & abilities</li>
            <li>
              Characters are the essential part of Enjoy and Earn and can be leveled-up, enhanced
              and minted
            </li>
            <li>
              Each Character has its own unique background and is interconnected with its webtoon
            </li>
          </ul>

          <Button
            onClick={handleRedirectToEnjoyAndEarn}
            className="uppercase w-full lg:w-[410px] border-[#fff] border-[1px] bg-[#000] text-white !py-[21.5px] mt-[60px] relative text-[18px] leading-[18px]"
          >
            {lang["about/intro-btn"]}
          </Button>
        </div>
        <div className="top-[129px] right-[150px] hidden lg:block">
          <Image
            src={`${cloudfront}/images/card-character.png`}
            width={450}
            height={606}
            alt="character"
          />
        </div>
      </div>
      <div className="bg-[#151515] lg:bg-Equipment bg-cover bg-no-repeat pt-[60px] pb-[100px] lg:pt-[130px] lg:pb-[160px]">
        <div className="flex flex-col items-center w-fit mx-auto gap-[43px] lg:gap-[74px] px-[20px]">
          <div className="w-full text-left">
            <div className="text-[#EE312F] text-center lg:text-left">
              <div className="text-[44px] leading-[44px] lg:text-[65px] lg:leading-[65px] font-[900] mb-[40px]">
                Items
              </div>
              <div className="text-[20px] leading-[26px] lg:text-[28px] lg:leading-[36px] font-[600] mb-[50px] lg:mb-[45px]">
                <div>Users can activate specific equipment items</div>
                to increase their overall attributes.
              </div>
            </div>
            <ul className="text-[18px] leading-[27px] text-white flex flex-col gap-[20px] list-disc ml-[25px]">
              <li>There are four item categories: Hat, Glasses, Medicine, and Ring</li>
              <li>Wearing items will add raw bonus to the corresponding attributes of Character</li>
            </ul>
          </div>
          <div className="w-full grid grid-cols-2 grid-rows-2 gap-x-3 gap-y-8 lg:flex lg:flex-row lg:justify-start lg:gap-[20px] lg:flex-no-wrap">
            {listItems.map((item) => (
              <div
                key={item.name}
                className="w-full lg:w-fit max-w-[154px] lg:max-w-[180px] text-center mx-auto"
              >
                <div className="flex flex-col border-[1px] border-[#FFF] rounded-[20px] w-full lg:w-fit h-fit">
                  <div className="relative w-[153px] h-[159px] lg:w-[180px] lg:h-[165px]">
                    <Image
                      className="rounded-t-[20px]"
                      src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}${item.image}`}
                      layout="fill"
                      alt="avatar"
                    />
                  </div>
                  <div className="flex flex-col gap-[10px] text-[10px] lg:text-[16px] py-[15px] px-[10px] lg:py-[12px] lg:px-[15px] text-white">
                    <div className="text-left text-[15px] leading-[19px] font-[600]">
                      #{item.title}
                    </div>
                    <div className="flex flex-col gap-[2px]">
                      <div className="flex justify-between">
                        <div className="text-[#FFFFFF66] text-[11px] leading-[16px]">Price</div>
                        <div className="flex items-center text-[12px] leading-[18px] font-[600]">
                          {item.priceAmount} {getTokenName(item.priceToken)}
                          <div className="w-4 h-4 ml-1">{getTokenIcon(item.priceToken)}</div>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <div className="text-[#FFFFFF66] text-[11px] leading-[16px]">Bonus</div>
                        <div className="flex items-center text-[10px] text-[#27AE60] leading-[18px] font-[600]">
                          {item.bonus}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-[12px] w-full mt-[20px]">
                  <div className="text-white text-[20px] leading-[20px] font-[600]">
                    {item.name}
                  </div>
                  <div className="text-[#FFFFFF99] text-[12px] leading-[18px]">
                    {item.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-start w-full">
            <Button
              onClick={handleRedirectToEnjoyAndEarn}
              className="uppercase w-full lg:w-[410px] border-[#fff] border-[1px] bg-transfer text-white !py-[21.5px] mt-[17px] lg:mt-[-14px] relative text-[18px] leading-[18px]"
            >
              {lang["about/intro-btn"]}
            </Button>
          </div>
        </div>
      </div>
      <div className="bg-[#000] pt-[60px] pb-[100px] px-[20px] lg:px-[180px] 2xl:pt-[130px] 2xl:pb-[160px]">
        <div className="flex flex-col lg:flex-row lg:justify-between">
          <div className="w-full lg:w-[50%] 2xl:w-[36%] text-left">
            <div className="text-[#EE312F] text-center lg:text-left">
              <div className="text-[44px] leading-[44px] lg:text-[65px] lg:leading-[65px] font-[900] mb-[40px]">
                Badge
              </div>
              <div className="text-[20px] leading-[26px] lg:text-[28px] lg:leading-[36px] font-[600] mb-[60px] lg:mb-[45px]">
                TOO3 users can enhance their potential earnings by applying badges to their accounts
                that boost different factors in the E&E.
              </div>
            </div>
            <ul className="text-[18px] leading-[27px] text-white flex flex-col gap-[20px] list-disc ml-[25px]">
              <li>
                Along with items that boost primary stats, there are badges that can be earned by
                completing certain tasks in the Enjoy and Earn mechanism.
              </li>
              <li>
                By earning the badges, you will be able to equip them and boost your earning
                capabilities.
              </li>
            </ul>
            <Button
              onClick={handleRedirectToEnjoyAndEarn}
              className="hidden lg:block uppercase w-full lg:w-[410px] border-[#fff] border-[1px] bg-[#000] text-white !py-[21.5px] mt-[60px] relative text-[18px] leading-[18px]"
            >
              {lang["about/intro-btn"]}
            </Button>
          </div>
          <div className="mt-[40px] lg:mt-0">
            <div className="flex gap-[10px] lg:gap-[45px] text-center justify-center">
              {listBadges.map((item) => (
                <div key={item.name} className="w-full max-w-[196px] lg:w-fit lg:max-w-[198px]">
                  <div className="flex flex-col border-[1px] border-[#FFF] rounded-[20px] w-fit h-fit mx-auto">
                    <div className="relative w-[168px] h-[162px] lg:w-[196px] lg:h-[174px]">
                      <Image
                        className="rounded-t-[20px]"
                        src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}${item.image}`}
                        layout="fill"
                        alt="avatar"
                      />
                    </div>
                    <div className="flex flex-col gap-[10px] text-[10px] lg:text-[16px] py-[15px] px-[10px] lg:py-[12px] lg:px-[15px] text-white">
                      <div className="text-left text-[15px] leading-[19px] font-[600]">
                        {item.title}
                      </div>
                      <div className="flex flex-col gap-[2px]">
                        <div className="flex justify-between">
                          <div className="text-[#FFFFFF66] text-[11px] leading-[16px]">Price</div>
                          <div className="flex items-center text-[12px] leading-[18px] font-[600]">
                            {item.priceAmount} {getTokenName(item.priceToken)}
                            <div className="w-4 h-4 ml-1">{getTokenIcon(item.priceToken)}</div>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <div className="text-[#FFFFFF66] text-[11px] leading-[16px] flex-1 text-left">
                            Benefit
                          </div>
                          <div className="flex items-center text-[10px] leading-[18px] font-[600] flex-1 text-right">
                            {item.benefit}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[12px] w-full mt-[20px]">
                    <div className="text-white text-[20px] leading-[20px] font-[600]">
                      {item.name}
                    </div>
                    <div className="text-[#FFFFFF99] text-[12px] leading-[18px]">
                      {item.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button
              onClick={handleRedirectToEnjoyAndEarn}
              className="block lg:hidden uppercase w-full lg:w-[410px] border-[#fff] border-[1px] bg-[#000] text-white !py-[21.5px] mt-[60px] relative text-[18px] leading-[18px]"
            >
              {lang["about/intro-btn"]}
            </Button>
          </div>
        </div>
      </div>

      <DefaultLayoutTitleComponent
        colorTitle="#EE312F"
        title="RoadMap"
        bg={isMobile ? "bg-[#000]" : "bg-Roadmap"}
        customClass="bg-cover bg-no-repeat"
        customHeightForBg={!isMobile && heightRoadmap ? heightRoadmap : ""}
      >
        {isMobile && (
          <div className="flex flex-col text-white px-[22.5px] mx-auto w-fit">
            <div className="flex flex-col gap-[90.5px]">
              {listRoadMap.map((data) => (
                <div key={data.year} className="flex flex-col gap-[30px]">
                  <div className="text-[30px] leading-[30px] font-[600]">{data.year}</div>
                  {data.data.map((ele) => (
                    <div key={ele.title}>
                      <div className="text-[20px] leading-[20px] font-[700] mb-[10px]">
                        {ele.title}
                      </div>
                      <div className="flex flex-col gap-[7px]">
                        {ele.value.map((val) => (
                          <div className="flex gap-[10px]" key={val.name}>
                            <div
                              className={classNames(
                                "border-[1px] py-[2px] px-[7.5px] rounded-[999px] w-[42px] text-[14px] leading-[18px]",
                                `border-[${val.key === "DEV" ? "#EE312F" : "#fff"}]`,
                                `text-[${val.key === "DEV" ? "#EE312F" : "#fff"}]`,
                              )}
                            >
                              {val.key}
                            </div>
                            <div className="whitespace-nowrap">{val.name}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </DefaultLayoutTitleComponent>

      <StayInformed />

      <Footer />
    </>
  );
};

export default About;
