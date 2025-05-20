import { EChartsOption } from "echarts";
import ReactECharts from "echarts-for-react";
import Image from "next/image";
import { useCallback } from "react";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import DefaultLayoutTitleComponent from "./commons/DefaultLayoutTitleComponent";
import Footer from "./commons/Footer";
import ItemWithBgImageComponent from "./commons/ItemWithBgImageComponent";
import StayInformed from "./commons/StayInformed";

const TokenComponent = () => {
  const listCheckFlowToken = [
    {
      checkSgt: true,
      checkSrt: true,
      value: "Character Level Up",
    },
    {
      checkSgt: true,
      checkSrt: true,
      value: "Character Breeding",
    },
    {
      checkSgt: true,
      checkSrt: false,
      value: "Equipment Item Upgrade",
    },
    {
      checkSgt: false,
      checkSrt: true,
      value: "Badge Claim",
    },
  ];

  const [isMobile] = useWindowResizeMobile(1023);
  const [isTwolineChart] = useWindowResizeMobile(1280);
  const cloudfront = process.env.NEXT_PUBLIC_CLOUDFRONT_URL;

  const renderDescription = useCallback(
    (title: string) => {
      switch (title) {
        case "tokenTitle":
          return (
            <div className="text-[20px] leading-[26px] 3xl:text-[28px] 3xl:leading-[36.4px] font-[600] w-full lg:w-[50%] mx-auto">
              {isMobile ? (
                <>
                  <div>TOO3 is building a token economy with $FLKZ and $EP.</div>
                  <div>
                    FLKZ tokens have limited issuance and have different burning mechanisms from EP
                    tokens.
                  </div>
                </>
              ) : (
                <>
                  <div>TOO3 is building a token economy with</div>
                  <div>$FLKZ and $EP.</div>
                  <div>
                    FLKZ tokens have limited issuance and have different burning mechanisms from EP
                    tokens.
                  </div>
                </>
              )}
            </div>
          );
        case "tokenFlow":
          return (
            <div className="text-[20px] leading-[26px] 3xl:text-[28px] 3xl:leading-[36.4px] font-[600] w-full lg:w-[50%] mx-auto">
              <div>
                FLKZ token holders can subscribe to webtoons, stake their tokens, and participate in
                key governance votes to earn rewards.
              </div>
            </div>
          );
      }
    },
    [isMobile],
  );

  const optionChart: EChartsOption = {
    legend: {
      icon: "circle",
      textStyle: {
        color: "#ffffff",
        fontSize: 12,
        lineHeight: 12,
        fontFamily: "Outfit",
      },
    },
    tooltip: {
      trigger: "axis",
      showContent: true,
      axisPointer: {
        type: "cross",
        label: {
          backgroundColor: "#EE312F",
        },
      },
      valueFormatter: (value) => {
        return value + "%";
      },
    },
    // dataset: {
    //     source: [
    //         [
    //             "Year",
    //             "2023",
    //             "2024",
    //             "2025",
    //             "2026",
    //             "2027",
    //             "2028",
    //             "2029",
    //             "2030",
    //             "2031",
    //             "2032",
    //             "2033",
    //         ],
    //         ["Reserve", 2.22, 5.03, 7.63, 10.23, 12.83, 15, 15, 15, 15, 15, 15],
    //         ["Ecosystem", 0, 2.22, 5.56, 8.89, 10, 10, 10, 10, 10, 10, 10],
    //         ["Marketing", 0.17, 2.33, 4.33, 6.33, 8.33, 10, 10, 10, 10, 10, 10],
    //         ["Investment", 0, 3.33, 8.33, 13.33, 15, 15, 15, 15, 15, 15, 15],
    //         ["Team", 0, 0, 0, 0.42, 2.92, 5, 5, 5, 5, 5, 5],
    //         [
    //             "Community",
    //             0.38,
    //             5.25,
    //             9.75,
    //             14.25,
    //             18.75,
    //             23.25,
    //             27.75,
    //             32.25,
    //             36.75,
    //             41.25,
    //             45,
    //         ],
    //     ],
    // },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: [2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033],
      axisLine: {
        lineStyle: {
          color: "#961b19",
        },
      },
      axisLabel: {
        color: "#EE312F",
      },
    },
    yAxis: {
      gridIndex: 0,
      axisLabel: {
        formatter: "{value} %",
      },
      axisLine: {
        lineStyle: {
          color: "#EE312F",
        },
      },
      splitLine: {
        lineStyle: {
          color: "#961b19",
        },
      },
    },
    grid: isTwolineChart ? { top: "60%", left: "15%", right: "5%" } : { left: "55%" },
    series: [
      {
        name: "Investment",
        type: "line",
        stack: "Total",
        // areaStyle: {},
        emphasis: { focus: "series" },
        color: ["#DEF163"],
        showSymbol: false,
        data: [0, 3.33, 8.33, 13.33, 15, 15, 15, 15, 15, 15, 15],
      },
      {
        name: "Ecosystem",
        type: "line",
        stack: "Total",
        // areaStyle: {},
        emphasis: { focus: "series" },
        color: ["#9050E0"],
        showSymbol: false,
        data: [0, 2.22, 5.56, 8.89, 10, 10, 10, 10, 10, 10, 10],
      },
      {
        name: "Team",
        type: "line",
        stack: "Total",
        // areaStyle: {},
        emphasis: { focus: "series" },
        color: ["#565656"],
        showSymbol: false,
        data: [0, 0, 0, 0.42, 2.92, 5, 5, 5, 5, 5, 5],
      },
      {
        name: "Community",
        type: "line",
        stack: "Total",
        // areaStyle: {},
        emphasis: { focus: "series" },
        color: ["#EE312F"],
        showSymbol: false,
        data: [0.38, 5.25, 9.75, 14.25, 18.75, 23.25, 27.75, 32.25, 36.75, 41.25, 45],
      },
      {
        name: "Reserve",
        type: "line",
        stack: "Total",
        // areaStyle: {},
        emphasis: { focus: "series" },
        color: ["#418DE6"],
        showSymbol: false,
        data: [2.22, 5.03, 7.63, 10.23, 12.83, 15, 15, 15, 15, 15, 15],
      },
      {
        name: "Marketing",
        type: "line",
        stack: "Total",
        // areaStyle: {},
        emphasis: { focus: "series" },
        color: ["#FF9A3D"],
        showSymbol: false,
        data: [0.17, 2.33, 4.33, 6.33, 8.33, 10, 10, 10, 10, 10, 10],
      },
      {
        type: "pie",
        id: "pie",
        radius: isTwolineChart ? (window.innerWidth < 576 ? "60%" : "40%") : "65%",
        center: isTwolineChart ? ["50%", "30%"] : ["25%", "50%"],
        label: {
          color: "#EE312F",
          fontSize: isTwolineChart && window.innerWidth < 576 ? 10 : 14,
          formatter: isTwolineChart && window.innerWidth < 576 ? "{c}%\n{b}" : "{b}: ({c}%)",
        },
        labelLine: {
          lineStyle: {
            color: "#EE312F",
          },
          length2: isTwolineChart && window.innerWidth < 576 ? 0 : 15,
          length: isTwolineChart && window.innerWidth < 576 ? 10 : 15,
        },
        data: [
          {
            value: 15,
            name: "Reserve",
          },
          {
            value: 10,
            name: "Ecosystem",
          },
          {
            value: 10,
            name: "Marketing",
          },
          {
            value: 15,
            name: "Investment",
          },
          {
            value: 5,
            name: "Team",
          },
          {
            value: 45,
            name: "Community",
          },
        ],
        color: ["#418DE6", "#9050E0", "#FF9A3D", "#DEF163", "#565656", "#EE312F"],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)",
          },
        },
      },
    ],
  };

  return (
    <div className="w-full">
      <DefaultLayoutTitleComponent
        title="TOO3 Tokens"
        bg="bg-[#EE312F]"
        description={renderDescription("tokenTitle")}
      >
        <div className="flex justify-center mt-[60px] lg:mt-[80px] gap-[20px] lg:gap-[35px] items-center">
          <div className="flex flex-col items-center">
            <div className="red-circle-token w-[120px] h-[120px] lg:w-[350px] lg:h-[350px] flex items-center justify-center">
              <div className="relative w-[60px] h-[51px] lg:w-[200px] lg:h-[172px]">
                <Image
                  src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/token/FLKZ.png`}
                  layout="fill"
                  alt="token"
                />
              </div>
            </div>
            <div className="flex gap-[11px] flex-col items-center mt-[34px]">
              <div className="text-[25px] leading-[31px] lg:text-[40px] lg:leading-[50px] font-[900]">
                $FLKZ
              </div>
              <div className="text-center">
                <div className="text-[18px] leading-[23px] lg:text-[24px] lg:leading-[30px] font-[700]  w-[75%] lg:w-full mx-auto lg:mx-0 xl:w-fit">
                  Governance Token
                </div>
                <div className="text-[12px] leading-[15px] lg:text-[18px] lg:leading-[23px]">
                  Total Supply: 1 Billion
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-[10px] lg:gap-[18px] items-center mt-[-150px]">
            <div
              style={{
                backgroundImage: `url(${
                  process.env.NEXT_PUBLIC_CLOUDFRONT_URL
                }/images/token/arrow-swap${isMobile ? "-sm" : ""}.svg)`,
              }}
              className="bg-no-repeat w-[44px] lg:w-[63px] h-[15px]"
            ></div>
            <div className="text-white text-[14px] leading-[14px] lg:text-[20px] lg:leading-[20px]">
              Swap
            </div>
            <div
              style={{
                transform: "rotate(180deg)",
                backgroundImage: `url(${
                  process.env.NEXT_PUBLIC_CLOUDFRONT_URL
                }/images/token/arrow-swap${isMobile ? "-sm" : ""}.svg)`,
              }}
              className="bg-no-repeat w-[44px] lg:w-[63px] h-[15px]"
            ></div>
          </div>
          <div className="flex flex-col items-center">
            <div className="yellow-circle-about w-[120px] h-[120px] lg:w-[350px] lg:h-[350px] flex items-center justify-center">
              <div className="relative w-[60px] h-[66px] lg:w-[200px] lg:h-[195px]">
                <Image
                  src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/token/EP.png`}
                  layout="fill"
                  alt="token"
                />
              </div>
            </div>
            <div className="flex gap-[11px] flex-col items-center mt-[34px]">
              <div className="text-[25px] leading-[31px] lg:text-[40px] lg:leading-[50px] font-[900]">
                $EP
              </div>
              <div className="text-center">
                <div className="text-[18px] leading-[23px] lg:text-[24px] lg:leading-[30px] font-[700] w-[50%] mx-auto lg:mx-0 lg:w-fit">
                  Reward Token
                </div>
                <div className="text-[12px] leading-[15px] lg:text-[18px]">Unlimited Supply</div>
              </div>
            </div>
          </div>
        </div>
      </DefaultLayoutTitleComponent>

      <DefaultLayoutTitleComponent
        title="Tokens Flow"
        colorTitle="#EE312F"
        description={renderDescription("tokenFlow")}
      >
        <div className="flex flex-col gap-[60px] lg:gap-[90px] items-center">
          <ItemWithBgImageComponent
            percent={1}
            customClass="max-w-[708px] max-h-[708px] bg-TokenFlow"
          />
          <div className="flex w-full lg:w-auto flex-col lg:min-w-[723px]">
            <div className="flex border-b-[1px] py-[14.5px] lg:py-[24px] border-[#EE312F] items-center">
              <div className="flex-1 flex justify-center">
                <div
                  style={{
                    backgroundImage: `url(${cloudfront}/images/token/FLKZ.png)`,
                  }}
                  className="bg-cover w-[50px] h-[43px] lg:w-[70px] lg:h-[60px] bg-no-repeat"
                ></div>
              </div>
              <div className="w-[241px]"></div>
              <div className="flex-1 flex justify-center">
                <div
                  style={{
                    backgroundImage: `url(${cloudfront}/images/token/EP.png)`,
                  }}
                  className="bg-cover w-[50px] h-[43px] lg:w-[70px] lg:h-[60px] bg-no-repeat"
                ></div>
              </div>
            </div>
            {listCheckFlowToken.map((ele) => (
              <div key={ele.value} className="flex border-b-[1px] border-[#EE312F] items-center">
                <div className="flex-1 flex justify-center">
                  {ele.checkSgt && (
                    <div
                      style={{
                        backgroundImage: `url(${cloudfront}/images/token/check.svg)`,
                      }}
                      className="bg-cover bg-no-repeat w-[20px] h-[15px]"
                    ></div>
                  )}
                </div>
                <div className="text-white py-[13px] lg:py-[19.5px] text-[16px] leading-[24px] lg:text-[18px] lg:leading-[27px] w-[215px] lg:w-[241px] text-center">
                  {ele.value}
                </div>
                <div className="flex-1 flex justify-center">
                  {ele.checkSrt && (
                    <div
                      style={{
                        backgroundImage: `url(${cloudfront}/images/token/check.svg)`,
                      }}
                      className="bg-cover bg-no-repeat w-[20px] h-[15px]"
                    ></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </DefaultLayoutTitleComponent>

      <DefaultLayoutTitleComponent
        customClass={window.innerWidth < 576 ? "!px-0" : ""}
        title="$FLKZ  Token  Metrics"
        colorTitle="#EE312F"
      >
        <div className="sm:px-[15%] lg:px-0">
          <div className="flex flex-col lg:flex-row justify-between lg:justify-center gap-[75px] lg:gap-[3%] 3xl:gap-[10%] lg:px-0 lg:mt-[80px]">
            <ReactECharts
              option={optionChart}
              style={{ width: "100%", height: isTwolineChart ? "100vh" : "50vh" }}
            />
          </div>
        </div>
      </DefaultLayoutTitleComponent>

      <DefaultLayoutTitleComponent
        title="E&E  Structure"
        bg="bg-[#EE312F]"
        customClass="bg-cover bg-no-repeat"
      >
        <div className="sm:px-[15%] lg:px-[5%] 3xl:px-[110px] mt-[40px] lg:mt-[60px] flex justify-center">
          <ItemWithBgImageComponent
            percent={isMobile ? 335 / 425 : 1222 / 538}
            customClass="lg:bg-FlowChart bg-FlowChartMB"
          />
        </div>
      </DefaultLayoutTitleComponent>

      <StayInformed />
      <Footer />
    </div>
  );
};

export default TokenComponent;
