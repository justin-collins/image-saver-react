import { render } from "@test";
import { Drawer } from "../drawer";

describe("Drawer", (): void => {
	it("renders successfully", () => {
		expect(() => render(<Drawer />)).not.toThrow();
	});
});