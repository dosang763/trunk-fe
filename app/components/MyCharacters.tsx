import classNames from "classnames";
import Image from "next/image";
import { useRouter } from "next/router";
import { useCallback, useContext, useEffect } from "react";
import AppContext from "../contexts/AppContext";
import { routeActions, TRoute } from "../features/route/routeSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { getTokenIcon, getTokenName } from "../utils/common";
import { Button } from "./bases/Button";
import Footer from "./commons/Footer";
import StayInformed from "./commons/StayInformed";
import authApi from "../services/query/endpoints/auth";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { modalSliceActions } from "../features/modal/modal";
import { authActions } from "../features/auth/authSlice";
import { ROUTER } from "../constants/route";

const MyCharactersComponent = () => {
  const { lang } = useContext(AppContext).state;
  const dispatch = useAppDispatch();
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const [authRelationUuid] = authApi.useLazyAuthRealtionUuidQuery();
  const router = useRouter();
  const { relation_uuid } = router.query;
  const listItems = [
    {
      image: "/images/enjoyandearn/Hat.png",
      title: "0235S",
      priceAmount: "80",
      priceToken: "1",
      bonus: "+2 Memory",
      name: "Hat",
      description:
        "Depending on the type of hat, it increases the Memory stat by the set stat associated with the particular hat.",
    },
    {
      image: "/images/enjoyandearn/Glasses.png",
      title: "167S",
      priceAmount: "70",
      priceToken: "1",
      bonus: "+1 Focus",
      name: "Glasses",
      description:
        "Depending on the type of glasses, it increases the Focus stat by the set stat associated with the particular glasses.",
    },
    {
      image: "/images/enjoyandearn/Medicine.png",
      title: "16728",
      priceAmount: "10",
      priceToken: "1",
      bonus: "+2 Endurance",
      name: "Medicine",
      description:
        "Depending on the type of medicine, it increases the Endurance stat by the set stat associated with the particular medicine.",
    },
    {
      image: "/images/enjoyandearn/Ring.png",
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
      image: "/images/enjoyandearn/badges-1.png",
      title: "Badge A",
      priceAmount: "10",
      priceToken: "1",
      benefit: "20% Bonus Daily earning",
      name: "Daily earning",
      description:
        "A feature that increases the maximum earning amount per day by the amount of the specified badge.",
    },
    {
      image: "/images/enjoyandearn/badges-2.png",
      title: "Badge A",
      priceAmount: "10",
      priceToken: "1",
      benefit: "20% Bonus Episodes limit",
      name: "Episodes limit",
      description:
        "A function that increases the maximum number of episodes that can be received per day by the amount of the specified badge.",
    },
  ];

  const handleRedirectToMyCharacters = useCallback(() => {
    const enjoyPage = ROUTER.MY_CHARACTERS;
    dispatch(routeActions.setRoute(enjoyPage as TRoute));
    router.push(enjoyPage);
  }, [dispatch, router]);

  const channelLogin = new BroadcastChannel("login_success");

  useEffect(() => {
    (async () => {
      if (relation_uuid) {
        const data = await authRelationUuid(relation_uuid as string);
        localStorage.setItem(LOCAL_STORAGE_KEYS.isAuth, "true");
        dispatch(authActions.setToken("true"));
        channelLogin.postMessage("Login success!");
      }
    })();
  }, [relation_uuid, authRelationUuid, dispatch]);

  useEffect(() => {
    if (
      userProfile?.syncStatus === "pending" &&
      userProfile?.userToomics?.directionFrom === "toomics"
    ) {
      dispatch(modalSliceActions.addToQueue({ type: "popup/sync-sns" }));
    }
  }, [dispatch, userProfile?.syncStatus, userProfile?.userToomics?.directionFrom]);

  return (
    <div className="w-full">
      <div className="bg-characterMB lg:bg-Character 5xl:bg-Character1 bg-cover bg-no-repeat pb-[100px] 2xl:pb-[160px] px-[20px] lg:px-[5%] pt-[60px] 2xl:pt-[150px] 2xl:px-[150px] max-h-[1263px] 2xl:max-h-[842px]">
        <div className="flex 5xl:justify-center 5xl:gap-[210px]">
          <div className="w-full lg:w-[50%] 2xl:w-[36%] 5xl:w-[30%] text-left">
            <div className="text-[#EE312F] text-center lg:text-left">
              <div className="text-[44px] leading-[44px] lg:text-[65px] lg:leading-[65px] font-[900] mb-[40px]">
                NFT Character
              </div>
              <div className="text-[20px] leading-[26px] lg:text-[28px] lg:leading-[36px] font-[600] mb-[60px] lg:mb-[45px]">
                Leveraging popular IPs, Sightn utilizes them to create NFT characters with unique
                backgrounds.
              </div>
            </div>
            <div className="flex lg:hidden flex-wrap gap-[9px] mb-[40px] justify-center">
              {Array(4)
                .fill(0)
                .map((ele, index) => (
                  <div
                    key={index}
                    style={{
                      backgroundImage: `url(${
                        process.env.NEXT_PUBLIC_CLOUDFRONT_URL
                      }/images/enjoyandearn/card-${index + 1}.png)`,
                    }}
                    className={classNames("bg-cover bg-no-repeat w-[163px] h-[232px]")}
                  ></div>
                ))}
            </div>
            <ul className="text-[18px] leading-[27px] text-white flex flex-col gap-[20px] list-disc ml-[25px]">
              <li>Token rewards are based on the characters’ scarcity, level & abilities</li>
              <li>
                Characters are the essential part of Enjoy and Earn and can be leveled-up, enhanced
                and minted
              </li>
              <li>
                Each Character NFT has its own unique background and is interconnected with its
                webtoon
              </li>
            </ul>

            <Button
              onClick={handleRedirectToMyCharacters}
              className="uppercase w-full lg:w-[410px] border-[#fff] border-[1px] bg-[#000] text-white !py-[21.5px] mt-[60px] relative text-[18px] leading-[18px]"
            >
              {lang["about/intro-btn"]}
            </Button>
          </div>
          <div className="hidden 5xl:block w-[380px]"></div>
        </div>
      </div>
      <div className="bg-EquipmentMobile lg:bg-Equipment bg-cover bg-no-repeat pt-[60px] pb-[100px] lg:pt-[130px] lg:pb-[160px]">
        <div className="flex flex-col items-center w-fit mx-auto gap-[43px] lg:gap-[74px] px-[20px] lg:px-[15%] 2xl::px-[26%]">
          <div className="w-full text-left">
            <div className="text-[#EE312F] text-center lg:text-left">
              <div className="text-[44px] leading-[44px] lg:text-[65px] lg:leading-[65px] font-[900] mb-[40px]">
                NFT Items
              </div>
              <div className="text-[20px] leading-[26px] lg:text-[28px] lg:leading-[36px] font-[600] mb-[50px] lg:mb-[45px]">
                Users can activate specific equipment items to increase their overall attributes.
              </div>
            </div>
            <ul className="text-[18px] leading-[27px] text-white flex flex-col gap-[20px] list-disc ml-[25px]">
              <li>There are four item categories: Hat, Glasses, Medicine, and Ring</li>
              <li>Wearing items will add raw bonus to the corresponding attributes of Character</li>
            </ul>
          </div>
          <div className="flex w-full flex-row justify-center lg:justify-start gap-[9px] lg:gap-[20px] flex-wrap lg:flex-no-wrap">
            {listItems.map((item) => (
              <div key={item.name} className="w-full lg:w-fit max-w-[163px] lg:max-w-[180px]">
                <div className="flex flex-col border-[1px] border-[#FFF] rounded-[20px] w-full lg:w-fit h-fit">
                  <div className="relative w-[161px] h-[159px] lg:w-[180px]">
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
              onClick={handleRedirectToMyCharacters}
              className="uppercase w-full lg:w-[410px] border-[#fff] border-[1px] bg-[#000] text-white !py-[21.5px] mt-[17px] lg:mt-[-14px] relative text-[18px] leading-[18px]"
            >
              {lang["about/intro-btn"]}
            </Button>
          </div>
        </div>
      </div>
      <div className="bg-[#000] pt-[60px] pb-[100px] px-[20px] lg:px-[5%] 2xl:pt-[130px] 2xl:px-[160px] 2xl:pb-[160px]">
        <div className="flex flex-col lg:flex-row justify-between 2xl:justify-center 2xl:gap-[121px]">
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
                Along with NFT items that boost primary stats, there are badges that can be earned
                by completing certain tasks in the Enjoy and Earn mechanism.
              </li>
              <li>
                By earning the badges, you will be able to equip them and boost your earning
                capabilities.
              </li>
            </ul>
            <Button
              onClick={handleRedirectToMyCharacters}
              className="hidden lg:block uppercase w-full lg:w-[410px] border-[#fff] border-[1px] bg-[#000] text-white !py-[21.5px] mt-[60px] relative text-[18px] leading-[18px]"
            >
              {lang["about/intro-btn"]}
            </Button>
          </div>
          <div className="mt-[40px] lg:mt-0">
            <div className="flex gap-[10px] lg:gap-[20px] justify-center">
              {listBadges.map((item) => (
                <div key={item.name} className="w-full max-w-[163px] lg:w-fit lg:max-w-[180px]">
                  <div className="flex flex-col border-[1px] border-[#FFF] rounded-[20px] w-fit h-fit">
                    <div className="relative w-[161px] h-[162px] lg:w-[179px]">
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
              onClick={handleRedirectToMyCharacters}
              className="block lg:hidden uppercase w-full lg:w-[410px] border-[#fff] border-[1px] bg-[#000] text-white !py-[21.5px] mt-[60px] relative text-[18px] leading-[18px]"
            >
              {lang["about/intro-btn"]}
            </Button>
          </div>
        </div>
      </div>
      <StayInformed />
      <Footer />
    </div>
  );
};

export default MyCharactersComponent;
