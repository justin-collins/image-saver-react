import { render } from "@test";
import { MediaDetailHeader } from "../media-detail-header";
import { MediaContextProvider } from "@iv/context";

describe("MediaDetailHeader", (): void => {
	it("renders successfully", () => {
		expect(() => render(<MediaContextProvider><MediaDetailHeader /></MediaContextProvider>)).not.toThrow();
	});
});