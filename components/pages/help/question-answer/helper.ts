import { QAA_STATUS } from "@/constants/enum";
import * as yup from "yup";

export const schema = () =>
  yup.object().shape({
    // customerServiceCategoryId: yup.number().required("Category is required"),
    title: yup.string().required("Title is required").trim(),
    description: yup.string().required("Description is required").trim(),
    files: yup
      .array()
      .of(
        yup
          .object()
          .shape({
            url: yup.string().required("File URL is required"),
          })
          .required("File URL is required")
      )
      // .min(1, "At least one file is required")
      .required(),
  });

export const text =
  "Welcome to TOO3.\n\nTOO3 is a Web3 Digital Contents Platform.\n" +
  "Starting with comics on this Web3 platform, TOO3 offers the opportunity to enjoy a variety of digital contents such as e-books, music, and videos in a web3 environment while earning rewards. \n\n" +
  "Additionally, TOO3 provides a user-friendly UI and UX, creating a familiar environment for both users accustomed to Web3 and those familiar with Web2 content. \n\n" +
  "Currently, TOO3's first category of contents, comics, is available through a partnership with a global webtoon platform that has 75 million users worldwide. We will continue to offer enjoyment by partnering with various genres of Digital Contents Platforms. \n\n" +
  "We hope you truly enjoy your time spent while earning lots of rewards at TOO3.Let's Enjoy and Earn. \n\n Thank you.";
export const dataMock = [
  {
    id: 1,
    title: "Title",
    content: "Content",
    status: QAA_STATUS.WAITING,
    time: "2023-05-01",
  },
  {
    id: 2,
    title: "Title",
    content: text,
    status: QAA_STATUS.COMPLETE,
    time: "2023-05-01",
    replies: [
      {
        id: 1,
        content:
          "Welcome to TOO3.\n\n" +
          "TOO3 is a Web3 Digital Contents Platform. Starting with comics on this Web3 platform, TOO3 offers the opportunity to enjoy a variety of digital contents such as e-books, music, and videos in a web3 environment while earning rewards.",
      },
    ],
  },
];
