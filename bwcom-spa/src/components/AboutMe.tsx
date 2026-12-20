"use client";

import React, { useState } from "react";
import {
  Container,
  Header,
  Modal,
  SpaceBetween,
} from "@cloudscape-design/components";

const IMAGES_BASE_URL = import.meta.env.VITE_IMAGES_BASE_URL ?? "";

const photos = [
  {
    id: "1",
    alt: "Preston",
    thumbSrc: `${IMAGES_BASE_URL}/web-content/thumbs/1.jpg`,
    fullSrc: `${IMAGES_BASE_URL}/web-content/1.jpg`,
  },
  {
    id: "2",
    alt: "Natalie",
    thumbSrc: `${IMAGES_BASE_URL}/web-content/thumbs/2.jpg`,
    fullSrc: `${IMAGES_BASE_URL}/web-content/2.jpg`,
  },
  {
    id: "3",
    alt: "Family",
    thumbSrc: `${IMAGES_BASE_URL}/web-content/thumbs/3.jpg`,
    fullSrc: `${IMAGES_BASE_URL}/web-content/3.jpg`,
  },
  {
    id: "4",
    alt: "Leighton",
    thumbSrc: `${IMAGES_BASE_URL}/web-content/thumbs/4.jpg`,
    fullSrc: `${IMAGES_BASE_URL}/web-content/4.jpg`,
  },
];

const AboutMe: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<
    (typeof photos)[number] | null
  >(null);

  return (
    <Container>
      <SpaceBetween direction="vertical" size="m">
        <section>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: "clamp(0.25rem, 1vw, 1rem)",
            }}
          >
            {photos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                style={{
                  border: "none",
                  padding: 0,
                  background: "transparent",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "1 / 1",
                    overflow: "hidden",
                    borderRadius: "8px",
                  }}
                >
                  <img
                    src={photo.thumbSrc}
                    alt={photo.alt}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </button>
            ))}
          </div>
        </section>

        <section>
          <SpaceBetween direction="vertical" size="s">
            <Header variant="h2">About Me</Header>
            <p>Hi, I&apos;m Brent 👋</p>
            <p>
              I grew up in Omaha and studied Computer Science and Mathematics at
              UNO. Shortly after college, I moved to Dallas, which has been home
              since 2009. I met my wife, Natalie, at a TNSR New Year&apos;s 2014
              running club party, and we got married at the Filter Building on
              White Rock Lake in 2016. We have two kids, Preston and Leighton,
              and for now we&apos;re settled in Allen, Texas. We&apos;ve done a
              lot of traveling and exploring as a family. A few of our favorite
              trips include Florida beach vacations, Christmas trips to
              Northwest Arkansas, and staycations at the Gaylord Texan.
              We&apos;ve also become cruise junkies. We enjoyed Disney Magic on
              my 40th birthday after the 2025 Houston Marathon, joined
              Natalie&apos;s family on a Princess cruise to Alaska in summer
              2025, and spent Thanksgiving on a ship in both 2016 (our
              honeymoon) and 2026 (as a family of four).
            </p>
            <p>
              At heart, I’m someone who enjoys the grind of a stable routine and
              continuous improvement. My fitness, work, and family rhythms are
              paramount. I like goals, long-term projects, and the kind of
              consistency that pays off over years, not weeks. That mindset
              shows up everywhere for me, from parenting to running to
              engineering.
            </p>
          </SpaceBetween>
        </section>

        <section>
          <SpaceBetween direction="vertical" size="s">
            <Header variant="h2">Masters Runner</Header>
            <p>
              I began training in 2011 and ran the Omaha Marathon in 3:09. I
              really wanted to run under three hours, but it was clear that I
              wasn&apos;t ready. The last 10K was a grind, but I pushed through
              with a 1:29 first half and 1:40 second half. Not long after, I ran
              the Athens Classic Marathon in Greece and my first Dallas
              Marathon. One year later, I qualified for Boston by running 2:56
              at the Chicago Marathon, which opened the door to chasing faster
              times and bigger goals.
            </p>
            <p>
              Somewhere along the way I fell in love with training, improving,
              and competing. In 2013, things took a serious leap forward: I ran
              2:40 at Boston and then 2:33 at the California International
              Marathon. Since then, I’ve run more than 40 marathons, and I’ve
              learned that it’s the event best suited to my strengths as an
              athlete.
            </p>
            <p>
              My key milestones include running 2:28 four times—Berlin 2016,
              Chicago 2018, Lincoln 2024 at age 39, and Indianapolis 2025 at age
              40. As a masters runner, I have focused more on high-volume
              threshold training and lifestyle discipline to maintain and even
              improve my fitness. I’ve also completed the 6-star Abbott World
              Marathon Majors medal at the Tokyo Marathon in 2018, and across
              the World Marathon Majors my average finish time is 2:32.
            </p>
            <p>
              In 2026, I had a surprisingly strong performance at the Paris
              Marathon, where I ran my first marathon PB since 2018, finishing
              in 2:27:50 at age 41. I was 72nd overall, 2nd in the men’s 40–44
              age group, and 7th in the open division out of 60,000 runners.
              Since then, I&apos;ve run my first trail marathon in Paris, Texas,
              and competed at the Chicago Marathon in October 2026. Right now,
              I&apos;m on a break from serious running, but I expect to return
              to training and racing in the near future.
            </p>
          </SpaceBetween>
        </section>

        <section>
          <SpaceBetween direction="vertical" size="s">
            <Header variant="h2">Software Developer</Header>
            <p>
              I started my career at Raytheon, working on AWIPS II forecasting
              software for the National Weather Service. I worked on the WarnGen
              application, which is the tool NWS forecasters use to issue
              tornado and severe thunderstorm warnings. After moving to Dallas,
              I joined a small company called Corepoint Health, where I grew
              into a Principal Software Engineer role working on the Corepoint
              Integration Engine. Corepoint was (and is) an amazing product,
              built by an equally amazing leadership team. By the end of that
              chapter, I had architectural responsibility for Corepoint’s web
              applications, spanning .NET REST APIs and an Angular frontend.
            </p>
            <p>
              I stayed with the company through M&A, leadership changes, and
              founder exits as Corepoint became Rhapsody. Between 2021 and 2024,
              I held a series of roles including Engineering Manager, Director
              of Engineering overseeing the Corepoint product, and Cloud
              Engineering Manager, where I led the effort to deliver Corepoint
              as a PaaS on AWS. In these roles, I really rounded out my servant
              leadership and product management skills as we began to develop
              the first cloud-native solutions for our security-minded customers
              who traditionally relied on on-premises deployments.
            </p>
            <p>
              I spent 2025 at Rhapsody building Axon, the LLM-backed
              intelligence layer for Rhapsody’s LLM chat and agentic features.
              Our stack was built on LangGraph, FastAPI, Next.js, and Langfuse,
              all hosted on AWS. This was one of my most fulfilling and
              rewarding experiences, working with a team that genuinely embraced
              the DevOps mindset. During this year we really accelerated
              delivery with parallel agentic development and the beginnings of a
              software factory. We were able to deliver features to the market
              nearly as quickly as we could design them. This was the first time
              in my career where I was able to build an idea and ship it to
              production in a single day.
            </p>
            <p>
              In September 2026, I made the leap to leave a company I had been
              with for nearly 17 years. I had the opportunity to work with an
              old friend and mentor at a much larger scale at Jeppesen
              ForeFlight. In my current role, I&apos;m an engineering manager
              building the Developer Experience platform. I&apos;m building the
              tools and systems that support about 1,000 engineers across the
              organization (and world) who build industry-leading aviation
              software.
            </p>
          </SpaceBetween>
        </section>

        <section>
          <Header variant="h2">Links</Header>
          <ul style={{ listStyleType: "disc", paddingLeft: "1.25rem" }}>
            <li>
              <a
                href="https://www.youtube.com/watch?v=E-AKRn_rxgc"
                target="_blank"
                rel="noreferrer"
              >
                December 2025 Interview
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/brentwoodle/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://www.strava.com/dashboard"
                target="_blank"
                rel="noreferrer"
              >
                Strava
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://www.tumblr.com/blog/brentwoodle"
                target="_blank"
                rel="noreferrer"
              >
                Old Blog (through 2018)
              </a>
            </li>
          </ul>
        </section>
      </SpaceBetween>
      <Modal
        visible={Boolean(selectedPhoto)}
        onDismiss={() => setSelectedPhoto(null)}
        header={selectedPhoto?.alt ?? "Photo"}
        size="large"
      >
        {selectedPhoto && (
              <img
                src={selectedPhoto.fullSrc}
                alt={selectedPhoto.alt}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
        )}
      </Modal>
    </Container>
  );
};

export default AboutMe;
