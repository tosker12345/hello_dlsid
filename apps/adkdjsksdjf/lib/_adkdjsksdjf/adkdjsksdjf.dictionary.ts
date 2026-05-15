
import { serviceDictionary } from "@akanjs/dictionary";

import type { AdkdjsksdjfEndpoint } from "./adkdjsksdjf.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<AdkdjsksdjfEndpoint>((fn) => ({}))
  .translate({});
