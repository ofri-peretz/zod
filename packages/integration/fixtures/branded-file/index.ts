// z.core.File must not restate members of a global File whose size is narrower than number

import * as z from "zod";

export const size: Bytes = z.file().parse(null).size;
