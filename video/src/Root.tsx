import React from "react";
import { Composition } from "remotion";
import { LynqHouseDeals } from "./LynqCase";
import { LynqAB } from "./LynqAB";
import { LynqOffice } from "./LynqOffice";
import { KC1, KC2, KC3, KC4, KC5, KC6, KC7 } from "./KidsCodingCase";
import { PipEp1, PipEp1Ar, PipEp2, PipEp2Ar, PipEp3, PipEp3Ar, PipEp4, PipEp4Ar, PipEp5, PipEp5Ar } from "./PipSeries";
import { LYNQ_STORY, LYNQ_STORY_SECONDS } from "./LynqStory";
import { PipHook1 } from "./PipHook";
import { AdamEp1 } from "./AdamStory";
import { LynqCrm, LynqMenu } from "./LynqServices";
import { GuessOutput1, PovFirstTry, PythonCan, Speedrun } from "./CodeItFun";
import { PovClosed, PovHungry, RateReply, RedFlags } from "./LynqFun";
import { LynqSocialWeek, LynqTextBack, LynqTextBackTrades } from "./LynqDemos";
import { JumpQuiz, OneSentence } from "./CodeItDemos";
import { AdamFilm } from "./AdamFilm";
import { LynqSamFilm } from "./LynqSamFilm";
import { CodeItEveryone, LynqIdea } from "./PhoneAds";
import { PostAiQuestion, PostFirstProgram, PostFree, PostLessons, PostNoInstall, PostOneNumber, PostParentSentence, PostPrivate, PostSayAGame, PostTeachers, PostThreeGames, PostWhatTheyBuild } from "./CodeItPosts";
import { PostAchievements, PostArcade, PostRecipe, PostSearch, PostThread, PostWanted } from "./CodeItPosts2";
import { CodeItBuilt } from "./CodeItBuilt";
import { FRAMES, HlCover, Story } from "./LynqStories";
import { LynqElevenPm, LynqElevenPmRF } from "./LynqElevenPm";
import { LynqOffer } from "./LynqOffer";
import { LynqSketch } from "./LynqSketch";
import { LynqOffer2 } from "./LynqOffer2";
import { CodeItEp1 } from "./CodeItEp1";
import { CodeItMonster } from "./CodeItMonster";
import { LynqBuilt } from "./LynqBuilt";
import { LynqNinePm } from "./LynqNinePm";
import { LynqNiche } from "./LynqNiche";
import { LynqScrollReno } from "./LynqScrollReno";
import { LynqDeskSites } from "./LynqDeskSites";
import { CodeItRun3D } from "./CodeItRun3D";
import { CodeItFix3D, CodeItRecap3D, CodeItSleep3D, CodeItQuiz3D } from "./CodeIt3DWeek";
import { CodeItFix, PostMonsterLoose } from "./CodeItFix";
import { LynqDeskPicMenu, LynqPicDish } from "./LynqDeskPic";
import { LynqNeon } from "./LynqNeon";
import { LynqElevenPmVO, CodeItTabletVO, LynqSketchVO, CodeItMoonVO, LynqNotesVO, LynqOfferVO, CodeItDay1VO, LynqOffer2VO, LynqNeonVO, LynqBuiltVO, CodeItEp1VO, LynqDeskSitesVO, CodeItMonsterVO, LynqNinePmVO, CodeItFixVO, LynqDeskMenuVO, LynqPdfSpinVO, LynqLine7VO, CodeItRunButtonVO, LynqDetailVO, LynqSixWeeksVO, LynqFormVO } from "./Voiced";
import { LynqNotes } from "./LynqNotes";
import { LynqGoogle, LynqMissed, LynqQuote, LynqReviews, LynqPhone, LynqLink, LynqSpeed, yoDur, LynqQuote3, LynqReviews3, LynqPhone3, LynqLink3, LynqSpeed3 } from "./LynqWeek2";
import { RealKingsbridge, RealCodeItGame, REAL_KB_DUR, REAL_CI_DUR } from "./Real";
import { GFIX, GFixReviews, GFixHours, GFixBook, GFixPhotos, GFixReviewsPlain, GFixHoursPlain, GFixBookPlain, GFixPhotosPlain } from "./GCheck";
import { TOON_DUR, ToonFamily, ToonTeacher, ToonLesson, ToonBuilt } from "./Toon";
import { KidIdeas } from "./KidIdeas";
import { KID, kidDur, KidFun, KidStuck, KidParent, KidTeacher } from "./Kid";
import { MISS, missDur, MissBarber, MissPlumber, MissRestaurant, MissMechanic, MissQr, MissReview } from "./Miss";
import { CodeItRoar, CodeItQ2, CodeItMom, CodeItBug, CodeItSchool, CodeItScore, CodeItSleep2, w2dur, CodeItBug3, CodeItSchool3, CodeItScore3, CodeItSleep3b } from "./CodeIt3DWeek";
import { CodeItDinner, CodeItLessons, CodeItQuiz, CodeItTablet, CodeItToys, CodeItMoon, CodeItDay1, CodeItFridge } from "./CodeItReels";
import { CLIENT_COVERS, ClientCover, HL2, HlCover2 } from "./LynqHighlights";
import { LynqMoneyAr } from "./PhoneStoryAr";
import { LynqMoney, LynqMoneyCover, LynqGridCover, LynqMoneyFeedCover, LynqMoneyPhotoCover } from "./PhoneStory";
import { D3Controller, D3Dial, D3Dinner, D3Fridge, D3Ladybug, D3Remote, D3Snake, D3Trophy, LuxDial, LuxNumbers, LuxOneNumber, LuxOneNumberDark, LuxPhoto } from "./CodeItPosts3";
import { LynqAorB, LynqBeforeHire, LynqGridBasket, LynqGridBottle, LynqGridCups, LynqGridHourglass, LynqGridPadlock, LynqObjSign, LynqObjStopwatch, LynqWkBasket, LynqWkBottle, LynqWkChair, LynqWkCups, LynqWkHourglass, LynqWkPadlock, LynqOneSentence, LynqSignV2, LynqPhoneFirst, LynqSendLink, LynqSixScreens } from "./LynqPosts";
import { ShowcaseBarber, ShowcaseCafe, ShowcaseGym } from "./Showcase";

const C = (id: string, component: React.FC, seconds: number) => <Composition id={id} component={component} durationInFrames={Math.round(seconds * 30)} fps={30} width={1080} height={1920} />;

export const Root: React.FC = () => (
  <>
    {[PostOneNumber, PostThreeGames, PostParentSentence, PostLessons, PostAiQuestion, PostFree, PostSayAGame, PostNoInstall, PostWhatTheyBuild, PostTeachers, PostFirstProgram, PostPrivate].map((P, i) => <Composition key={`cp${i}`} id={`codeit-post-${i + 1}`} component={P} durationInFrames={1} fps={30} width={1080} height={1350} />)}
    {[PostThread, PostArcade, PostAchievements, PostWanted, PostSearch, PostRecipe].map((P, i) => <Composition key={`cq${i}`} id={`codeit-idea-${i + 1}`} component={P} durationInFrames={1} fps={30} width={1080} height={1350} />)}
    {[LuxOneNumber, LuxOneNumberDark, LuxPhoto, LuxNumbers, LuxDial].map((P, i) => <Composition key={`lx${i}`} id={`codeit-lux-${i + 1}`} component={P} durationInFrames={1} fps={30} width={1080} height={1350} />)}
    {[D3Dial, D3Trophy, D3Controller, D3Snake, D3Dinner, D3Fridge, D3Ladybug, D3Remote].map((P, i) => <Composition key={`d3${i}`} id={`codeit-3d-${i + 1}`} component={P} durationInFrames={1} fps={30} width={1080} height={1350} />)}
    {[LynqOneSentence, LynqSixScreens, LynqBeforeHire, LynqSendLink, LynqPhoneFirst, LynqAorB].map((P, i) => <Composition key={`lp${i}`} id={`lynq-post-${i + 1}`} component={P} durationInFrames={1} fps={30} width={1080} height={1350} />)}
    {[LynqWkPadlock, LynqWkChair, LynqWkHourglass, LynqWkBottle, LynqWkCups, LynqWkBasket].map((P, i) => <Composition key={`lw${i}`} id={`lynq-wk-${i + 1}`} component={P} durationInFrames={1} fps={30} width={1080} height={1350} />)}
    {[LynqGridPadlock, LynqGridHourglass, LynqGridBottle, LynqGridCups, LynqGridBasket].map((P, i) => <Composition key={`lg${i}`} id={`lynq-grid-${i + 1}`} component={P} durationInFrames={1} fps={30} width={1080} height={1350} />)}
    {[LynqObjStopwatch, LynqObjSign, LynqSignV2].map((P, i) => <Composition key={`lo${i}`} id={`lynq-obj-${i + 1}`} component={P} durationInFrames={1} fps={30} width={1080} height={1350} />)}
    {C("lynq-housedeals", LynqHouseDeals, 17)}
    {C("lynq-ab-button", LynqAB, 14)}
    {C("lynq-office", LynqOffice, 16)}
    {[KC1, KC2, KC3, KC4, KC5, KC6, KC7].map((K, i) => <Composition key={i} id={`kidscoding-0${i + 1}`} component={K} durationInFrames={1} fps={30} width={1080} height={1920} />)}
    {C("pip-ep1", PipEp1, 15)}
    {C("pip-ep2", PipEp2, 14)}
    {C("pip-ep3", PipEp3, 15)}
    {C("pip-ep4", PipEp4, 15)}
    {C("pip-ep5", PipEp5, 13)}
    {C("pip-ep1-ar", PipEp1Ar, 14)}
    {C("pip-ep2-ar", PipEp2Ar, 14)}
    {C("pip-ep3-ar", PipEp3Ar, 15)}
    {C("pip-ep4-ar", PipEp4Ar, 15)}
    {C("pip-ep5-ar", PipEp5Ar, 13)}
    {C("pip-hook-1", PipHook1, 10)}
    {C("lynq-textback", LynqTextBack, 14.5)}
    {C("lynq-social-week", LynqSocialWeek, 14)}
    {C("lynq-textback-trades", LynqTextBackTrades, 16.5)}
    {C("codeit-one-sentence", OneSentence, 16)}
    {C("codeit-jump-quiz", JumpQuiz, 12.5)}
    {C("codeit-adam-film", AdamFilm, 16)}
    {C("lynq-sam-film", LynqSamFilm, 25.5)}
    {C("lynq-idea", LynqIdea, 14)}
    {FRAMES.map((f, k) => { const g = FRAMES.filter((x) => x.hl === f.hl); const i = g.indexOf(f); const P: React.FC = () => <Story f={f} i={i} n={g.length} />; return <Composition key={`st${k}`} id={`lynq-story-${f.hl}-${i + 1}`} component={P} durationInFrames={1} fps={30} width={1080} height={1920} />; })}
    {CLIENT_COVERS.map(([id, name]) => { const P: React.FC = () => <ClientCover name={name} />; return <Composition key={`cc${id}`} id={`lynq-client-cover-${id}`} component={P} durationInFrames={1} fps={30} width={1080} height={1920} />; })}
    {HL2.map(([h, P]) => <Composition key={`h2${h}`} id={`lynq-hl2-${h}`} component={P} durationInFrames={1} fps={30} width={1080} height={1920} />)}
    {HL2.map(([h]) => { const P: React.FC = () => <HlCover2 hl={h} />; return <Composition key={`h2c${h}`} id={`lynq-hl2-cover-${h}`} component={P} durationInFrames={1} fps={30} width={1080} height={1920} />; })}
    {["start", "websites", "systems", "ai", "booking", "reels"].map((h) => { const P: React.FC = () => <HlCover hl={h} />; return <Composition key={`hc${h}`} id={`lynq-hl-${h}`} component={P} durationInFrames={1} fps={30} width={1080} height={1920} />; })}
    {C("lynq-money", LynqMoney, 18.5)}
    {C("lynq-11pm", LynqElevenPm, 23)}
    {C("lynq-11pm-rf", LynqElevenPmRF, 25.5)}
    {C("lynq-offer", LynqOffer, 13)}
    {C("lynq-sketch", LynqSketch, 14)}
    {C("lynq-offer2", LynqOffer2, 17)}
    {C("lynq-neon", LynqNeon, 21)}
    {C("lynq-built", LynqBuilt, 38.2)}
    {C("lynq-9pm", LynqNinePm, 25)}
    {C("lynq-niche-barber", LynqNiche, 22)}
    {C("lynq-scroll-reno", LynqScrollReno, 17.5)}
    {C("lynq-desk-sites", LynqDeskSites, 20.5)}
    {C("codeit-run3d", CodeItRun3D, 12.6)}
    {C("codeit-fix3d", CodeItFix3D, 14.4)}
    {C("codeit-recap3d", CodeItRecap3D, 15)}
    {C("codeit-sleep3d", CodeItSleep3D, 11.2)}
    {C("codeit-fix", CodeItFix, 19)}
    {C("codeit-fix-vo", CodeItFixVO, 19)}
    {C("lynq-9pm-vo", LynqNinePmVO, 25)}
    {C("lynq-desk-menu-vo", LynqDeskMenuVO, 11.5)}
    {C("lynq-pdf-spin-vo", LynqPdfSpinVO, 12.8)}
    {C("lynq-line7-vo", LynqLine7VO, 11.4)}
    {C("codeit-runbtn-vo", CodeItRunButtonVO, 11)}
    {C("lynq-detail-vo", LynqDetailVO, 10.8)}
    {C("lynq-sixweeks-vo", LynqSixWeeksVO, 14.4)}
    {C("lynq-form-vo", LynqFormVO, 12.8)}
    {C("codeit-quiz3d", CodeItQuiz3D, 16.4)}
    {C("w2-lynq-google", LynqGoogle, yoDur("google"))}
    {C("w2-lynq-missed", LynqMissed, yoDur("missed"))}
    {C("w2-lynq-quote", LynqQuote, yoDur("quote"))}
    {C("w2-lynq-reviews", LynqReviews, yoDur("reviews"))}
    {C("w2-lynq-phone", LynqPhone, yoDur("phone"))}
    {C("w2-lynq-link", LynqLink, yoDur("link"))}
    {C("w2-lynq-speed", LynqSpeed, yoDur("speed"))}
    {C("w2-codeit-roar", CodeItRoar, w2dur("roar"))}
    {C("w2-codeit-q2", CodeItQ2, w2dur("q2"))}
    {C("w2-codeit-mom", CodeItMom, w2dur("mom"))}
    {C("w2-codeit-bug", CodeItBug, w2dur("bug"))}
    {C("w2-codeit-school", CodeItSchool, w2dur("school"))}
    {C("w2-codeit-score", CodeItScore, w2dur("score"))}
    {C("w2-codeit-sleep", CodeItSleep2, w2dur("sleep2", 2.6))}
    {C("real-lynq-kingsbridge", RealKingsbridge, REAL_KB_DUR)}
    {C("real-codeit-game", RealCodeItGame, REAL_CI_DUR)}
    {C("gfix-reviews", GFixReviews, GFIX.reviews.dur)}
    {C("gfix-hours", GFixHours, GFIX.hours.dur)}
    {C("gfix-book", GFixBook, GFIX.book.dur)}
    {C("gfix-photos", GFixPhotos, GFIX.photos.dur)}
    {C("gfix-reviews-plain", GFixReviewsPlain, GFIX.reviews.dur)}
    {C("gfix-hours-plain", GFixHoursPlain, GFIX.hours.dur)}
    {C("gfix-book-plain", GFixBookPlain, GFIX.book.dur)}
    {C("gfix-photos-plain", GFixPhotosPlain, GFIX.photos.dur)}
    {C("toon-family", ToonFamily, TOON_DUR)}
    {C("toon-teacher", ToonTeacher, TOON_DUR)}
    {C("toon-lesson", ToonLesson, TOON_DUR)}
    {C("toon-built", ToonBuilt, TOON_DUR)}
    {C("kid-fun", KidFun, kidDur(KID.fun))}
    {C("kid-stuck", KidStuck, kidDur(KID.stuck))}
    {C("kid-parent", KidParent, kidDur(KID.parent))}
    {C("kid-teacher", KidTeacher, kidDur(KID.teacher))}
    {C("miss-barber", MissBarber, missDur(MISS.barber))}
    {C("miss-plumber", MissPlumber, missDur(MISS.plumber))}
    {C("miss-restaurant", MissRestaurant, missDur(MISS.restaurant))}
    {C("miss-mechanic", MissMechanic, missDur(MISS.mechanic))}
    {C("miss-qr", MissQr, missDur(MISS.qr))}
    {C("miss-review", MissReview, missDur(MISS.review))}
    {C("w3-lynq-quote", LynqQuote3, yoDur("quote", true))}
    {C("w3-lynq-reviews", LynqReviews3, yoDur("reviews", true))}
    {C("w3-lynq-phone", LynqPhone3, yoDur("phone", true))}
    {C("w3-lynq-link", LynqLink3, yoDur("link", true))}
    {C("w3-lynq-speed", LynqSpeed3, yoDur("speed", true))}
    {C("w3-codeit-bug", CodeItBug3, w2dur("bug3"))}
    {C("w3-codeit-school", CodeItSchool3, w2dur("school3"))}
    {C("w3-codeit-score", CodeItScore3, w2dur("score3"))}
    {C("w3-codeit-sleep", CodeItSleep3b, w2dur("sleep3", 2.6))}
    <Composition id="codeit-ideas" component={KidIdeas} durationInFrames={1} fps={30} width={1540} height={2330} />
    <Composition id="codeit-pic-loose" component={PostMonsterLoose} durationInFrames={1} fps={30} width={1080} height={1350} />
    <Composition id="lynq-pic-dish" component={LynqPicDish} durationInFrames={1} fps={30} width={1080} height={1350} />
    <Composition id="lynq-pic-menu" component={LynqDeskPicMenu} durationInFrames={1} fps={30} width={1080} height={1350} />
    {C("lynq-desk-sites-vo", LynqDeskSitesVO, 20.5)}
    {C("codeit-monster-vo", CodeItMonsterVO, 23.5)}
    {C("codeit-ep1", CodeItEp1, 35)}
    {C("codeit-monster", CodeItMonster, 23.5)}
    {C("codeit-ep1-vo", CodeItEp1VO, 35)}
    {C("lynq-built-vo", LynqBuiltVO, 38.2)}
    {C("lynq-11pm-vo", LynqElevenPmVO, 30.4)}
    {C("codeit-tablet-vo", CodeItTabletVO, 16.6)}
    {C("lynq-sketch-vo", LynqSketchVO, 12.3)}
    {C("codeit-moon-vo", CodeItMoonVO, 17.5)}
    {C("lynq-notes-vo", LynqNotesVO, 20)}
    {C("lynq-offer-vo", LynqOfferVO, 21)}
    {C("lynq-offer2-vo", LynqOffer2VO, 18.2)}
    {C("lynq-neon-vo", LynqNeonVO, 25)}
    {C("codeit-day1-vo", CodeItDay1VO, 16.8)}
    {C("lynq-notes", LynqNotes, 18)}
    {C("codeit-quiz", CodeItQuiz, 15)}
    {C("codeit-lessons", CodeItLessons, 16.5)}
    {C("codeit-toys", CodeItToys, 17)}
    {C("codeit-dinner", CodeItDinner, 17.5)}
    {C("codeit-tablet", CodeItTablet, 17.5)}
    {C("codeit-moon", CodeItMoon, 16.5)}
    {C("codeit-day1", CodeItDay1, 16.5)}
    {C("codeit-fridge", CodeItFridge, 16.5)}
    {C("codeit-built", CodeItBuilt, 17.5)}
    {C("lynq-money-ar", LynqMoneyAr, 18.5)}
    <Composition id="lynq-money-feed-cover" component={LynqMoneyFeedCover} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="lynq-money-photo-cover" component={LynqMoneyPhotoCover} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="lynq-grid-cover" component={LynqGridCover} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="lynq-money-cover" component={LynqMoneyCover} durationInFrames={1} fps={30} width={1080} height={1920} />
    {C("codeit-everyone", CodeItEveryone, 18.6)}
    {C("adam-ep1", AdamEp1, 16)}
    {C("lynq-crm", LynqCrm, 13)}
    {C("lynq-menu", LynqMenu, 16.5)}
    {C("codeit-guess-1", GuessOutput1, 11)}
    {C("codeit-python-can", PythonCan, 10)}
    {C("codeit-pov-first-try", PovFirstTry, 9)}
    {C("codeit-speedrun", Speedrun, 11)}
    {C("lynq-red-flags", RedFlags, 12)}
    {C("lynq-pov-closed", PovClosed, 10.5)}
    {C("lynq-pov-hungry", PovHungry, 9.5)}
    {C("lynq-rate-reply", RateReply, 11)}
    {C("showcase-barber", ShowcaseBarber, 11)}
    {C("showcase-gym", ShowcaseGym, 11)}
    {C("showcase-cafe", ShowcaseCafe, 11)}
    {LYNQ_STORY.map((K, i) => (
      <React.Fragment key={i}>
        <Composition id={`lynq-story-${i + 1}`} component={K} defaultProps={{ lang: "en" as const }} durationInFrames={LYNQ_STORY_SECONDS[i] * 30} fps={30} width={1080} height={1920} />
        <Composition id={`lynq-story-${i + 1}-ar`} component={K} defaultProps={{ lang: "ar" as const }} durationInFrames={LYNQ_STORY_SECONDS[i] * 30} fps={30} width={1080} height={1920} />
      </React.Fragment>
    ))}
  </>
);
