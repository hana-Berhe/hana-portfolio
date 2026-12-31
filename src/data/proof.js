// Numbers a reviewer can check on GitHub. Update the date in Hero.jsx when you refresh them.
const garage = "https://github.com/abe-garage-team/abe-garage/pulls?q=is%3Apr";
const forum = "https://github.com/hana-Berhe/EvangadiForum/pulls?q=is%3Apr";

export const proof = [
  {
    value: "39 / 67",
    label: "Abe Garage pull requests authored by me",
    href: `${garage}+author%3Ahana-Berhe`,
  },
  {
    value: "40",
    label: "teammates' pull requests I merged on Evangadi Forum (8 people)",
    href: `${forum}+is%3Amerged+-author%3Ahana-Berhe`,
  },
  {
    value: "41",
    label: "teammates' pull requests I reviewed on Evangadi Forum",
    href: `${forum}+reviewed-by%3Ahana-Berhe+-author%3Ahana-Berhe`,
  },
  {
    value: "187",
    label: "automated tests across the two projects, CI on every pull request",
  },
];
