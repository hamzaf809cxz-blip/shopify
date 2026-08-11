The user wants to make the Shopify store fully customizable via the Shopify Theme Editor (Liquid + Sections).
We have a React application (SPA) where data is hardcoded in `src/data.ts` and `src/App.tsx`.

Approach to bridge React + Shopify Liquid for full customizability:
1.  **Global Data Object (`window.SHOPIFY_DATA`)**: In `theme.liquid` and other Liquid templates/sections, we will dump Liquid objects (like `{{ shop | json }}`, `{{ product | json }}`) into a `window.SHOPIFY_DATA` object.
2.  **Section Settings**: We will create `.liquid` files in `sections/` that use `{% schema %}` to define customizable fields (e.g., hero text, colors). These sections will render a script tag: `window.SHOPIFY_DATA.sections['hero'] = {{ section.settings | json }};`.
3.  **React Integration**: The React app will read `window.SHOPIFY_DATA` on initialization. If it exists (running in Shopify), it uses that data. If not (running locally via Vite), it falls back to the hardcoded `data.ts`.

Let's modify `src/types.ts` and `src/data.ts` to export a function or hook to get this data.
