import crossly from "../../crossly.app.mjs";
import { toNumber } from "../../common/utils.mjs";

// The API takes any non-empty carrier string; these are the ones it recognizes.
const CARRIERS = [
  "usps",
  "ups",
  "fedex",
  "dhl",
  "canada_post",
  "royal_mail",
  "australia_post",
  "other",
];

export default {
  key: "crossly-add-tracking",
  name: "Add Tracking",
  description: "Submit a carrier and tracking number for an order and push it to the marketplace (marks the order shipped). [See the documentation](https://crossly.net/docs/api-orders#submit-tracking)",
  version: "0.0.2",
  type: "action",
  props: {
    crossly,
    orderId: {
      propDefinition: [
        crossly,
        "orderId",
      ],
    },
    carrier: {
      type: "string",
      label: "Carrier",
      description: "The shipping carrier, e.g. `usps`. Required.",
      options: CARRIERS,
    },
    trackingNumber: {
      type: "string",
      label: "Tracking Number",
      description: "The carrier tracking number, e.g. `9400111899223197428490`. Spaces are removed.",
    },
    labelCost: {
      type: "string",
      label: "Label Cost",
      description: "What the shipping label cost, in dollars, e.g. `5.40`. Counted against the sale in net profit.",
      optional: true,
    },
  },
  async run({ $ }) {
    const trackingNumber = String(this.trackingNumber).replace(/\s+/g, "");
    if (!trackingNumber) throw new Error("Tracking Number is required.");
    const labelCost = toNumber(this.labelCost, "Label Cost");
    const data = {
      trackingNumber,
      carrier: this.carrier,
    };
    if (labelCost !== undefined) data.labelCost = labelCost;
    const res = await this.crossly.addTracking({
      $,
      orderId: this.orderId,
      data,
    });
    $.export("$summary", `Submitted ${this.carrier} tracking ${trackingNumber} for order ${this.orderId}`);
    return res;
  },
};
