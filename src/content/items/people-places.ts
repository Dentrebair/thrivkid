import type { RecognitionItem } from "../../engine/types";
import { img, step } from "../helpers";

const r = (id: string, categoryId: string, src: string, alt: string, steps: RecognitionItem["learningSteps"]): RecognitionItem => ({
  kind: "recognition",
  id,
  categoryId,
  image: img(src, alt),
  learningSteps: steps,
});

export const peoplePlacesItems: RecognitionItem[] = [
  /* ---------- People ---------- */
  r("man", "people", "/media/people/portrait/man.webp", "Man", [step("Who is this?", "This is man")]),
  r("woman", "people", "/media/people/portrait/woman.webp", "Woman", [step("Who is this?", "This is woman")]),
  r("boy", "people", "/media/people/portrait/boy.webp", "Boy", [step("Who is this?", "This is boy")]),
  r("girl", "people", "/media/people/portrait/girl.webp", "Girl", [step("Who is this?", "This is girl")]),
  r("baby", "people", "/media/people/baby.webp", "Baby", [step("Who is this?", "This is baby")]),

  /* ---------- Occupations: name the profession, then "Who is <doing>?" → "<Profession> is <doing>" ---------- */
  r("doctor", "occupations", "/media/occupations/doctor.webp", "Doctor", [
    step("Who is this?", "This is doctor"),
    step("Where work?", "Doctor works hospital", { media: img("/media/occupations/doctor-at-hospital.webp", "Doctor working in a hospital ward") }),
    step("Who is helping people?", "Doctor is helping people", { media: img("/media/occupations/doctor-helping.webp", "Doctor checking a child") }),
  ]),
  r("teacher", "occupations", "/media/occupations/teacher.webp", "Teacher", [
    step("Who is this?", "This is teacher"),
    step("Where work?", "Teacher works school", { media: img("/media/occupations/teacher-at-school.webp", "Teacher with children at school") }),
    step("Who is teaching children?", "Teacher is teaching children", { media: img("/media/occupations/teacher-teaching.webp", "Teacher teaching children in a classroom") }),
  ]),
  r("police", "occupations", "/media/occupations/police.webp", "Police", [
    step("Who is this?", "This is police"),
    step("Who is stopping cars?", "Police is stopping cars", { media: img("/media/occupations/police-stopping-cars.webp", "Police officer stopping cars at a crossing") }),
  ]),
  r("driver", "occupations", "/media/occupations/driver.webp", "Driver", [
    step("Who is this?", "This is driver"),
    step("Who is driving bus?", "Driver is driving bus", { media: img("/media/occupations/driver-driving-bus.webp", "Driver driving a red bus on a Chennai road") }),
  ]),
  r("chef", "occupations", "/media/occupations/chef.webp", "Chef", [
    step("Who is this?", "This is chef"),
    step("Who is cooking food?", "Chef is cooking food"),
  ]),

  /* ---------- Places: lived-in scenes; "Who works?" shows the worker inside ---------- */
  r("hospital", "places", "/media/places/hospital.webp", "Hospital", [
    step("What is this?", "This is hospital"),
    step("Who works?", "Doctor works hospital", { media: img("/media/occupations/doctor-at-hospital.webp", "Doctor working in a hospital ward") }),
  ]),
  r("school-place", "places", "/media/places/school.webp", "School", [
    step("What is this?", "This is school"),
    step("Who works?", "Teacher works school", { media: img("/media/occupations/teacher-at-school.webp", "Teacher with children at school") }),
  ]),
  r("park", "places", "/media/places/park.webp", "Park", [
    step("What is this?", "This is park"),
    step("What doing?", "Children playing park"),
  ]),
  r("shop", "places", "/media/places/shop.webp", "Shop", [
    step("What is this?", "This is shop"),
    step("What use?", "Shop for buying"),
  ]),

  /* ---------- Rooms ---------- */
  r("room-bedroom", "rooms", "/media/rooms/bedroom.webp", "Bedroom", [
    step("What is this?", "This is bedroom"),
    step("What use?", "Bedroom for sleeping", { media: img("/media/rooms/bedroom-sleeping.webp", "Boy sleeping in the bedroom") }),
  ]),
  r("room-kitchen", "rooms", "/media/rooms/kitchen.webp", "Kitchen", [
    step("What is this?", "This is kitchen"),
    step("What use?", "Kitchen for cooking", { media: img("/media/rooms/kitchen-cooking.webp", "Woman cooking in the kitchen") }),
  ]),
  r("room-bathroom", "rooms", "/media/rooms/bathroom.webp", "Bathroom", [
    step("What is this?", "This is bathroom"),
    step("What use?", "Bathroom for bathing"),
  ]),
  r("room-living", "rooms", "/media/rooms/living-room.webp", "Living room", [
    step("What is this?", "This is living room"),
    step("What use?", "Living room for sitting", { media: img("/media/rooms/living-room-sitting.webp", "Family sitting in the living room") }),
  ]),
];

/* ---------- Actions ---------- */

const action = (id: string, media: ReturnType<typeof img>, answer: string): RecognitionItem => ({
  kind: "recognition",
  id,
  categoryId: "actions",
  image: media,
  learningSteps: [step("What doing?", answer)],
});

export const actionItems: RecognitionItem[] = [
  action("boy-running", img("/media/actions/boy-running.webp", "Boy running"), "Boy running"),
  action("boy-eating", img("/media/actions/boy-eating.webp", "Boy eating"), "Boy eating"),
  action("boy-sitting", img("/media/actions/boy-sitting.webp", "Boy sitting"), "Boy sitting"),
  action("boy-sleeping", img("/media/actions/boy-sleeping.webp", "Boy sleeping"), "Boy sleeping"),
  action("girl-walking", img("/media/actions/girl-walking.webp", "Girl walking"), "Girl walking"),
  action("man-driving", img("/media/actions/man-driving.webp", "Man driving"), "Man driving"),
  action("woman-cooking", img("/media/actions/woman-cooking.webp", "Woman cooking"), "Woman cooking"),
];
