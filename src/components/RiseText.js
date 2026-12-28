// A heading whose words rise into place one after another. The text itself stays plain for search engines and screen readers.
import { h } from "vue";
const RiseText = ({ text }) => text.split(" ").flatMap((w, i) => [i ? " " : "", h("span", { class: "rise" }, h("span", { style: { "--i": i } }, w))]);
RiseText.props = ["text"];
export default RiseText;
