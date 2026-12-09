const routeTabs = [...document.querySelectorAll(".route-tab")];
const timeline = document.querySelector("#route-timeline");

function selectRoute(selectedTab) {
  const selectedPlan = selectedTab.dataset.plan;

  for (const tab of routeTabs) {
    const isSelected = tab === selectedTab;
    tab.classList.toggle("is-active", isSelected);
    tab.setAttribute("aria-pressed", String(isSelected));
  }

  timeline.dataset.plan = selectedPlan;

  for (const item of timeline.querySelectorAll("[data-route]")) {
    item.hidden = item.dataset.route !== selectedPlan;
  }

  for (const copy of document.querySelectorAll("[data-for-plan]")) {
    copy.hidden = copy.dataset.forPlan !== selectedPlan;
  }
}

for (const tab of routeTabs) {
  tab.addEventListener("click", () => selectRoute(tab));
}

selectRoute(routeTabs.find((tab) => tab.classList.contains("is-active")));
