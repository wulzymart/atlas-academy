# Weekly external resources

## Goal

Give learners a clear external study assignment for each of Atlas Academy’s 48 weeks. The same assignments appear in the weekly lesson and on the Resources page when that week is selected. Learners should be able to open the relevant material and know exactly what to study.

## Approaches considered

- **Weekly lesson only.** Replace links shared across a module with a curated list inside each study week. Learners still need to open individual lessons to look ahead.
- **Weekly lesson and a week filter in Resources.** Use one set of assignments in both views. This is the selected approach because learners can find the same material while studying or planning ahead, with one list to maintain per week.

## Resource assignments

- Review the lesson topics and weekly deliverable for every week. Assign at least one relevant resource per week and add more where they cover a distinct part of the work.
- Start with the existing catalog. Add free, currently maintained or current-version public resources where the catalog lacks a good match. Check the provider’s material for relevance, access, and the exact section during curation.
- Each assignment identifies a catalog resource, the provider’s exact lesson, day, week, module, tutorial, or documentation heading, and the URL for the assigned material. Use the most specific verified link the provider publishes. If the provider exposes only a course or syllabus link, show the verified location within the course. Choose a different source if the location cannot be verified.
- A source can appear in multiple weeks when its assigned material is relevant. Record the specific assignment for each week. Keep source name and access details in the shared catalog so the existing price filters can use them.
- Store assignments with the app so week labels and links are visible offline. The external destination requires a connection. Loading the curriculum or filtering the resource list requires no external request.

## What learners see

Every lesson and integration lab in a given Atlas week shows the same optional resource section below its notes. For Week 3, an entry could read:

> PyTorch tutorials · Free
>
> Learn the Basics → Automatic Differentiation with `torch.autograd`

The link opens [the named PyTorch tutorial](https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html).

Resources opens in **All weeks**, showing the catalog once per source. The **Study week** selector includes all 48 weeks and their titles. Choosing a week shows only its assigned material, using the same entry rendering as the lesson. The free and paid filter applies within the selected week. If that combination has no entries, the view names the active criteria and offers a way to show all access types for that week. Resource text remains visible offline.

The work covers resource data, the lesson’s resource section, and the Resources filters. The builder can choose the data shape, file location, and filter state implementation within the existing static app.

## Verification

- Review all 48 weeks for a useful match and verify each resource’s title, exact assigned location, destination, and access against its provider.
- Check that all six lesson routes for each week render that week’s assignments and that the Resources view returns the same entries for the selected week.
- Check the catalog view, free and paid filters, empty results, and offline app shell. Run the existing lesson and assessment checks alongside the new resource checks.
