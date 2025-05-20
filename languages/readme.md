# Multi-languages guide

## Add a new phrase

### Step 1: Define `code` of each phrase in file: `languages.ts`

```
export interface ILanguage {
    ...
    "new/word": string;
    ...
}
```

### Step 2: Export these `code` from file `languages.ts` and then import them into the file:

`Lang[Country-Code].ts`

> `LangEN.ts`

```
export const LangEN: ILanguage = {
    ...
    "new/word": "New word",
    ...
}
```

> `LangKO.ts`

```
export const LangEN: ILanguage = {
    ...
    "new/word": "새 단어",
    ...
}
```

### Step 3: Input all these `phrases` into the destination file.

```
...
import React, { useContext } from "react";
import AppContext from "../contexts/AppContext";

const { lang } = useContext(AppContext).state;

return (
    <NoItemsComponent
        description={
            filters.keyword
                ? `${lang["new/word"]}`
                : `${lang["common/no-items"]}`
        }
    />
);
```
