# Architecture rules

- Ozon Seller uses a dedicated case route with source-copy data and reusable image slots; a slot renders the supplied CDN image when its data node carries a source, otherwise the temporary placeholder; its home card navigates to the page instead of opening presentation slides.
- Keep Ozon image comparison and evaluation cards as source-data node types rendered with shared accessible tabs and reusable image slots; this keeps editorial copy separate from interaction and preserves supplied image proportions.
- Ozon English copy uses case-scoped typed overrides of the shared source nodes and the global language selection; this preserves Russian copy, media, layout and navigation without duplicating the renderer.
- Ozon videos are source-data nodes served as MP4 assets with WebM fallback, a poster and native controls; this preserves the supplied recording while supporting playback across browsers.
- Related project cards reuse RelatedCases, opening page-based cases through links and the self-employed case through its existing ExperimentModal; this preserves each project's established navigation.

- Museum case translations use a case-scoped language context and a curated source-text dictionary; this preserves shared Notion rendering, original assets, block IDs and Russian content without changing other cases.
- Keep scenario classification based on source headings and translate only their presentation; this preserves specialised navigation, audio-guide and booking layouts in both languages.
- Keep translated museum illustration annotations in a case-scoped image map; preserve original phone screens and use original images in Russian mode.
- Aviasales English copy reuses the museum source-text translation context with its own case-scoped dictionary and page-ID set; this keeps Notion rendering, overrides and layout shared.
