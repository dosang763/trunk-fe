export const getContentToastMsgError = (
  type: string,
  nftType?: string,
  id?: string | number,
): { title: string; description: string; msg?: string } => {
  switch (type) {
    case "/offer/nft/not-exists":
      return {
        title: "Offer failed",
        description: "Item is no longer available",
      };

    case "box-gifts/cost":
    case "/offer/insufficient-balance":
    case "insufficient-balance":
      return {
        msg: "Insufficient balance",
        title: "",
        description: "",
      };

    case "/offer/exist":
      return {
        title: "Offer unsuccessfully",
        description: "You have made an offer for the item",
      };

    case "nft/buy/not-on-sale":
      return {
        title: "Purchase failed",
        description: "Item is no longer available",
      };

    case "user/existed":
      return {
        title: "Aborted unsuccessfully",
        description: "Item is no longer available",
      };

    case "box-gifts/unlock/not-extis":
      return {
        title: "Something went wrong",
        description: "",
      };

    case "box-gifts/claim":
      return {
        title: "Open unsuccessfully",
        description: "This gift box does not exist",
      };

    case "sale-nft":
      return {
        title: "List item unsuccessfully",
        description: `${nftType} #${id} has been on Marketplace`,
      };

    case "/offer/cancel/canceled":
      return {
        title: "Cancel failed",
        description: "You canceled the offer for this item",
      };

    case "equipment/upgrade/balance":
      return {
        msg: "Insufficient balance",
        title: "",
        description: "",
      };

    case "breed/mint/cost":
      return {
        msg: "Insufficient balance",
        title: "",
        description: "",
      };

    default:
      return {
        title: "System Error!",
        description: "",
        msg: "",
      };
  }
};
