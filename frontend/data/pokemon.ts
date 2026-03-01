import type { Pokemon } from "@/types";

export const pokemonList: Pokemon[] = [
  {
    id: "#0002",
    name: "Ivysaur",
    glowColor: "bg-green-500/10 group-hover:bg-green-500/20",
    types: [
      { label: "Grass", className: "bg-green-500 shadow-green-500/30" },
      { label: "Poison", className: "bg-purple-500 shadow-purple-500/30" },
    ],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKp-mp3mHh59qpmRCUj5HSpXJkZbAvJLNSQK-1fmV4-HUvHhdBoEDZLwSkcVFVF4MeXHMSizhZdoqaimZ2gOO-Y1aTdTev8STJOYqPiExEK4NyQC_qb6SnDRVwk8I2nEyfCbtf9zD7_LT2Cs4monNLzMCK_QjMKgIR91IurYeQhi7akjahr9hVoWl5Eh03YkUBbFWAgcNTF2_ZUZvSiejT9XwsF4dtbOPc-019xYpONHZrYfrhNpTnuE0Z7wctsSGPYRp-EG6TERMg",
    imgAlt: "Ivysaur official artwork",
  },
  {
    id: "#0006",
    name: "Charizard",
    glowColor: "bg-orange-500/10 group-hover:bg-orange-500/20",
    types: [
      { label: "Fire", className: "bg-orange-500 shadow-orange-500/30" },
      { label: "Flying", className: "bg-sky-500 shadow-sky-500/30" },
    ],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfKwaFvS9HAY1ELqNCyMBb-s9xCcIft0m7PffehaGKVHYctOHAXTHOm8BvO4ERENKEYKonYS86HnG4TDk1AvDw30NR8_zvq2WanYmME2O-eRVAqKZr-Rik0UBbFMGvziMYmWJhANG4SvzczCljqM1l2RlNj83RL4_sdRQQT6P7O7AqTC3rHZ0rM5qZxjapvx4S1qyGk-tSedjN0dRVfrQMnuejxO4Llr1vwCtdGmYRvY5OckCwr3hmwma7bcKDsm6V8TFt3bMM9QFZ",
    imgAlt: "Charizard official artwork",
  },
  {
    id: "#0100",
    name: "Voltorb",
    glowColor: "bg-yellow-500/10 group-hover:bg-yellow-500/20",
    types: [{ label: "Electric", className: "bg-yellow-500 shadow-yellow-500/30" }],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCp6vId2qf6MAfRBjJ5OqEJ5fyF-BtzH8_NFcGAWygeBkS1beYfcsyCG0lA99ILmDCUQFInjIymTEJJqWloeBMxTCCwFviKOy6_0NmlwvIKn4T4OKIzTM8u26CdEWNnTz-zSk0nctGtlxm5sgytFHxRrHo2SvzTR7Axg-5Ro0wrJK975Zo3JXbpiGJUSMLV6cGIy0x0CepbXdB-jcBuPNDnxcdKqBcL3-m67SR1UPvUbJZpfEtrTik4zOEwSRzdEIlk53dUmryi_AOQ",
    imgAlt: "Voltorb official artwork",
  },
  {
    id: "#0094",
    name: "Gengar",
    glowColor: "bg-purple-500/10 group-hover:bg-purple-500/20",
    types: [
      { label: "Ghost", className: "bg-purple-600 shadow-purple-600/30" },
      { label: "Poison", className: "bg-purple-500 shadow-purple-500/30" },
    ],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgrcsM7l28hv5h2CJLLmYkT2D2xzsjadx0rq8uzg123S9YccjXDBBL-Is7OFaMZJKyotKQ3FrJkWVsIJynSA1P6nc5eVI4DOSsLYSlEGyzDQuv9fxw8XsCA4GMktsIVP1fkVOkN9i7eRonEGKDPQtu3vG2SHis67IiTqc9MHEWfXeXBHLb3LETsmY4D884arIsZuCKa_Dq7bxHTOjQ-r6lStwzPfzdmrZjy11D3NPhXRXPbAdtY80YLWTLtz9EO9sTNYlc6W91uAGW",
    imgAlt: "Gengar official artwork",
  },
  {
    id: "#0025",
    name: "Pikachu",
    glowColor: "bg-yellow-400/10 group-hover:bg-yellow-400/20",
    types: [{ label: "Electric", className: "bg-yellow-500 shadow-yellow-500/30" }],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBa_vwQZQM-hjzM1-rqxUWx7tlsjA54S1YXGKYgIa0UrAnwfzB1_az8CylGdukV4tc3a43fwKql-u2JGmTmOsSO8bdgAG3PmN10v1KQZhdAjp-_7gSEcy9kPnvs-KYTjyVi13LrbEhrsxrdrnRAp100CBgxLroQGGjqZc8xRkMkgJdvg7VX2vhdxJv1Fc-ooRA4UBQAvpjioRQf9a_8rDnko8bkCp_zPay9DCU-Z1Po6jPvCd5LkTY2HxoPQploVX2TaI0Xu65JhE6f",
    imgAlt: "Pikachu official artwork",
  },
  {
    id: "#0007",
    name: "Squirtle",
    glowColor: "bg-blue-500/10 group-hover:bg-blue-500/20",
    types: [{ label: "Water", className: "bg-blue-500 shadow-blue-500/30" }],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWW3WcQuIGLYPALyRpuwUxJzSshDjSJT0d3RYOq2l3w5oPcOV-CVj3hOKAvPbcC-dlloJXx_pvtBTx-dJBGBG1s_BEQDltpnIMO6LEwELd9d8aODOG5FFC-fMrg7zC95IbwLjqSgK6qN11zlgmbzFgJNBz69RoRkGeccI65PQwto2yAqv6cEKrYIvO3Zy0y8irjyMlDml2VXwam_Fh4XgU4ArRDD5JxIhyvmQFk2ATZX_ZO8jEwgYGrYuPfcS6C0X8QGejwgfo_rWp",
    imgAlt: "Squirtle official artwork",
  },
];
