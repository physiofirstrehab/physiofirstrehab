import {
  Bone,
  Brain,
  ClipboardList,
  Footprints,
  Hand,
  HeartHandshake,
  House,
  Target,
  Thermometer,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type Treatment = {
  slug: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  body: string[];
  listTitle?: string;
  list?: string[];
};

const TODO = "[TODO: description from the clinic]";

export const treatments: Treatment[] = [
  {
    slug: "assessment",
    title: "Assessment",
    icon: ClipboardList,
    summary: "A full examination of your problem before any treatment or advice.",
    body: [
      "Prior to any treatment or advice, our chartered physiotherapists or sports rehabilitators will discuss your condition with you and carefully examine the nature of your problem, offering the best course of treatment.",
      "From the assessment we decide whether physiotherapy alone or a combination with sports rehabilitation is appropriate. Only then is a treatment programme tailored to your needs put in place.",
      "A full assessment with an initial treatment plan takes approximately 60 minutes or more. Follow-up treatment sessions take approximately 45 to 50 minutes.",
    ],
  },
  {
    slug: "orthopaedic-care",
    title: "Orthopaedic care",
    icon: Bone,
    summary: "Care for musculoskeletal problems of the upper limbs, spine and lower legs.",
    body: [
      "Our in-house experts are well equipped to address musculoskeletal issues, whether they affect the upper extremities, the spine, or extend down to the lower legs.",
      TODO,
    ],
  },
  {
    slug: "stroke-rehabilitation",
    title: "Stroke rehabilitation",
    icon: Brain,
    summary: "Rehabilitation after a stroke, in clinic or in your own home.",
    body: [TODO],
  },
  {
    slug: "geriatric-support",
    title: "Geriatric support",
    icon: HeartHandshake,
    summary: "Support for older adults, with home visits available.",
    body: [TODO],
  },
  {
    slug: "sports-massage",
    title: "Sports massage",
    icon: Hand,
    summary: "Massage as part of our range of manual techniques.",
    body: [
      "We use a wide range of manual techniques such as mobilisations, spinal and peripheral manipulation, massage and exercise therapy.",
      TODO,
    ],
  },
  {
    slug: "biomechanics-and-posture",
    title: "Biomechanics & posture",
    icon: Footprints,
    summary: "Looking at the alignment of the whole body and its effect on movement.",
    body: [
      "Biomechanics is one aspect that is often overlooked when assessing musculoskeletal injuries. In our practice we address the alignment of the whole body, in particular the lower limb, and its effect on normal movement and muscle balance.",
      "Pain and injury can arise when structures of the lower limb are not quite in line. This is referred to as mal-alignment. If the foot does not strike the ground properly, undue muscular strain and wear and tear on the joints can occur along the whole chain: foot, ankle, shin, knee, hip, back and neck.",
    ],
  },
  {
    slug: "acupuncture",
    title: "Acupuncture",
    icon: Target,
    summary: "Used for pain relief alongside other physiotherapy techniques.",
    body: [
      "Acupuncture has been practised for over 2,500 years. It is used by health professionals who are specially trained in acupuncture.",
      "It enhances pain modulation by stimulating the brain and the spinal cord, resulting in the release of natural pain killers called endorphins. Endorphins reduce the sensation of pain, assist the body's healing process and offer pain relief as a precursor to other exercises and manual therapies.",
    ],
    listTitle: "Acupuncture can be used for many conditions, including:",
    list: [
      "Soft tissue problems",
      "Frozen shoulder",
      "Acute and chronic spinal problems (low back pain, thoracic and cervical spine ailments)",
      "Tennis and golfer's elbow",
      "Migraines and headaches",
    ],
  },
  {
    slug: "electrotherapy",
    title: "Electrotherapy",
    icon: Zap,
    summary: "Electrical modalities for nerve and muscle related conditions.",
    body: [
      "Electrical modalities can be used to treat a variety of nerve and muscle related conditions.",
      "They are used for relief of muscle spasms, prevention of muscle wasting and muscle re-education, increasing local blood circulation, maintaining and increasing the range of motion of joints, and the relief and reduction of pain.",
    ],
    listTitle: "We use:",
    list: [
      "Electric muscle stimulators",
      "Therapeutic ultrasound",
      "Electro-acupuncture",
      "Transcutaneous electrical nerve stimulation (TENS)",
      "Interferential therapy",
    ],
  },
  {
    slug: "thermotherapy-and-cryotherapy",
    title: "Thermotherapy & cryotherapy",
    icon: Thermometer,
    summary: "Heat and cold treatment for soft tissue and muscle conditions.",
    body: [
      "Thermotherapy or cryotherapy can be used to treat a variety of soft tissue and muscle related conditions.",
      "They are used for relief of muscle spasms, increasing local blood circulation, maintaining and increasing the range of motion of joints, and the relief and reduction of pain.",
    ],
  },
  {
    slug: "home-visits",
    title: "Home visits",
    icon: House,
    summary: "Physiotherapy and rehabilitation in the comfort of your own home.",
    body: [
      "Home care services are available on request for patients who are unable to travel to our premises.",
      "We provide specialist physiotherapy and rehabilitation at your home for the ease, comfort and wellbeing of patients and carers alike. Home visits offer the exclusive attention of a health professional in the security and privacy of your own home.",
    ],
  },
];
