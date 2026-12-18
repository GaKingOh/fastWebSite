import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const questions = [
  {
    category: "YOUR PERFECT DAY",
    title: "아무 약속 없는 토요일,\n눈을 떴을 때 가장 끌리는 건?",
    answers: [
      ["커피 한 잔 들고 동네를 천천히 걷기", { quiet: 2, nature: 1 }],
      ["가보고 싶던 전시나 서점에 가기", { culture: 2, depth: 1 }],
      ["친구에게 연락해서 새로운 곳 가보기", { social: 2, adventure: 1 }],
      ["일단 나가서 마음 가는 대로 정하기", { spontaneous: 2, adventure: 1 }],
    ],
  },
  {
    category: "A GOOD CONVERSATION",
    title: "처음 만난 사람과 대화가\n잘 통한다고 느낄 때는?",
    answers: [
      ["별것 아닌 이야기에도 함께 웃을 때", { social: 2, spontaneous: 1 }],
      ["서로의 생각을 솔직하게 나눌 때", { depth: 2, quiet: 1 }],
      ["좋아하는 것을 이야기하며 눈이 반짝일 때", { culture: 1, social: 1 }],
      ["말이 없어도 편안한 순간이 있을 때", { quiet: 2, depth: 1 }],
    ],
  },
  {
    category: "YOUR KIND OF PLACE",
    title: "어떤 공간에서 가장\n나답다고 느끼나요?",
    answers: [
      ["나무와 초록이 보이는 작은 카페", { nature: 2, quiet: 1 }],
      ["사람들의 말소리가 기분 좋은 시장", { social: 2, adventure: 1 }],
      ["좋아하는 책과 음악이 있는 방", { culture: 1, quiet: 2 }],
      ["처음 와 본 낯선 동네", { adventure: 2, spontaneous: 1 }],
    ],
  },
  {
    category: "A CHANGE OF SCENERY",
    title: "딱 하루가 더 생긴다면\n어디로 떠나고 싶어요?",
    answers: [
      ["바다가 보이는 조용한 마을", { nature: 2, quiet: 1 }],
      ["골목마다 이야기가 있는 오래된 도시", { culture: 2, adventure: 1 }],
      ["친구들과 신나게 놀 수 있는 곳", { social: 2, spontaneous: 1 }],
      ["목적지 없이 기차를 타고 멀리", { adventure: 2, spontaneous: 2 }],
    ],
  },
  {
    category: "SOMETHING TO LEARN",
    title: "새로운 취미를 시작한다면\n무엇을 해볼까요?",
    answers: [
      ["손으로 천천히 만드는 공예", { quiet: 1, depth: 2 }],
      ["함께 땀 흘리는 야외 활동", { nature: 1, social: 1, adventure: 1 }],
      ["영화나 책을 함께 나누는 모임", { culture: 2, social: 1 }],
      ["그때그때 재미있어 보이는 것", { spontaneous: 2, adventure: 1 }],
    ],
  },
  {
    category: "A SMALL TREASURE",
    title: "여행을 다녀온 뒤\n가장 오래 남는 기억은?",
    answers: [
      ["우연히 만난 사람과의 이야기", { social: 2, spontaneous: 1 }],
      ["빛과 냄새까지 선명한 풍경", { nature: 2, depth: 1 }],
      ["걷다가 발견한 작은 가게나 공간", { culture: 1, adventure: 2 }],
      ["혼자 생각을 정리하던 고요한 순간", { quiet: 2, depth: 1 }],
    ],
  },
  {
    category: "WHEN YOU NEED A RESET",
    title: "조금 지친 날, 나를\n회복시켜주는 건?",
    answers: [
      ["아무에게도 맞추지 않는 혼자만의 시간", { quiet: 2, depth: 1 }],
      ["마음 놓이는 사람과의 수다", { social: 2 }],
      ["밖으로 나가 몸을 움직이기", { nature: 1, adventure: 2 }],
      ["좋아하는 음악, 영화, 책에 푹 빠지기", { culture: 2, quiet: 1 }],
    ],
  },
  {
    category: "SOMETHING UNEXPECTED",
    title: "계획에 없던 일이 생기면\n보통 나는?",
    answers: [
      ["일단 부딪혀 보고 즐겨보기", { spontaneous: 2, adventure: 1 }],
      ["잠깐 생각한 뒤 괜찮으면 해보기", { depth: 1, adventure: 1 }],
      ["누군가와 함께라면 더 좋아", { social: 2, spontaneous: 1 }],
      ["원래 하려던 계획도 소중하니까", { quiet: 1, depth: 1 }],
    ],
  },
  {
    category: "THE LITTLE DETAILS",
    title: "유독 마음에 오래 남는\n작은 순간은?",
    answers: [
      ["누군가 내 취향을 기억해 줬을 때", { depth: 1, social: 1 }],
      ["골목 끝에서 예쁜 풍경을 만났을 때", { nature: 2, adventure: 1 }],
      ["함께 웃다가 눈물이 났을 때", { social: 2 }],
      ["좋은 문장이나 장면을 발견했을 때", { culture: 2, depth: 1 }],
    ],
  },
  {
    category: "YOUR OWN LITTLE UNIVERSE",
    title: "마지막 질문이에요.\n나와 닮은 사람은 어떤 사람일까요?",
    answers: [
      ["다른 시선과 이야기를 나눌 수 있는 사람", { depth: 2, culture: 1 }],
      ["함께 새로운 순간을 만들어갈 사람", { adventure: 1, spontaneous: 1, social: 1 }],
      ["말하지 않아도 편안한 사람", { quiet: 2, depth: 1 }],
      ["좋아하는 것을 진심으로 좋아하는 사람", { culture: 1, social: 1, nature: 1 }],
    ],
  },
];

const traits = ["quiet", "adventure", "culture", "nature", "depth", "spontaneous", "social"];
const traitLabels = {
  quiet: "고요한 시간",
  adventure: "새로운 탐험",
  culture: "문화와 이야기",
  nature: "자연과 산책",
  depth: "깊은 대화",
  spontaneous: "즉흥의 즐거움",
  social: "따뜻한 연결",
};

const samplePeople = [
  { name: "서윤", age: 27, bio: "낯선 동네에서 좋은 커피 찾기", traits: [7, 4, 8, 7, 7, 4, 5], color: "#bc8e87" },
  { name: "도현", age: 30, bio: "영화 끝나고 나누는 긴 이야기", traits: [8, 3, 9, 4, 9, 2, 4], color: "#7189bd" },
  { name: "하린", age: 25, bio: "주말엔 어딘가로 떠나는 편", traits: [4, 9, 6, 8, 4, 8, 7], color: "#adad70" },
  { name: "민재", age: 29, bio: "책방, 전시, 그리고 느린 산책", traits: [8, 5, 9, 7, 8, 4, 4], color: "#a786ad" },
  { name: "유진", age: 26, bio: "좋아하는 노래를 함께 듣고 싶어요", traits: [6, 6, 7, 6, 6, 7, 8], color: "#729d9a" },
  { name: "준서", age: 31, bio: "계획 없는 여행이 제일 재밌어", traits: [4, 9, 5, 7, 5, 9, 6], color: "#c79868" },
  { name: "수아", age: 28, bio: "조용한 곳에서 나누는 솔직한 대화", traits: [9, 3, 6, 6, 9, 3, 4], color: "#a77a8b" },
  { name: "지호", age: 24, bio: "새로운 취향을 발견하는 중", traits: [5, 8, 8, 5, 6, 8, 7], color: "#738f77" },
];

function getTaste(answers) {
  return answers.reduce((total, answer) => {
    if (!answer) return total;
    Object.entries(answer.traits).forEach(([trait, score]) => {
      total[trait] += score;
    });
    return total;
  }, Object.fromEntries(traits.map((trait) => [trait, 0])));
}

function rankPeople(taste) {
  const vector = traits.map((trait) => taste[trait]);
  const magnitude = Math.sqrt(vector.reduce((sum, value) => sum + value ** 2, 0)) || 1;

  return samplePeople
    .map((person, index) => {
      const dot = vector.reduce((sum, value, i) => sum + value * person.traits[i], 0);
      const personMagnitude = Math.sqrt(person.traits.reduce((sum, value) => sum + value ** 2, 0));
      const similarity = dot / (magnitude * personMagnitude || 1);
      const match = Math.max(61, Math.min(98, Math.round(68 + similarity * 30 + ((index * 7) % 5 - 2))));
      const angle = (index / samplePeople.length) * Math.PI * 2;
      const distance = 1.25 + (100 - match) / 45;
      const strongestTrait = traits[person.traits.indexOf(Math.max(...person.traits))];
      return {
        ...person,
        match,
        tag: traitLabels[strongestTrait],
        position: [
          Math.cos(angle) * distance + Math.sin(index * 2.3) * 0.28,
          Math.sin(angle) * distance * 0.69 + Math.cos(index * 1.7) * 0.25,
          Math.sin(index * 1.4) * 0.72,
        ],
      };
    })
    .sort((a, b) => b.match - a.match);
}

function TasteUniverse({ people, nickname, variant, selectedName, onSelect }) {
  const canvasRef = useRef(null);
  const onSelectRef = useRef(onSelect);
  const selectedNameRef = useRef(selectedName);
  const [tooltip, setTooltip] = useState(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    selectedNameRef.current = selectedName;
  }, [selectedName]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: variant === "hero", antialias: true });
    } catch (error) {
      console.error("WebGL 화면을 초기화하지 못했습니다.", error);
      setWebglFailed(true);
      return undefined;
    }

    setWebglFailed(false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(variant === "map" ? "#222b36" : "#f6f5f0", variant === "map" ? 1 : 0);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 8);

    const universe = new THREE.Group();
    scene.add(universe);
    const geometry = new THREE.SphereGeometry(0.055, 18, 18);
    const nodeMeshes = [];

    people.forEach((person, index) => {
      const position = person.position ?? [
        Math.cos(index * 1.91) * (1.05 + (index % 3) * 0.18),
        Math.sin(index * 2.17) * 0.72,
        Math.sin(index * 1.41) * 0.76,
      ];
      const material = new THREE.MeshBasicMaterial({ color: person.color });
      const node = new THREE.Mesh(geometry, material);
      node.position.set(...position);
      node.scale.setScalar(0.82 + (person.match ?? 75) / 180);
      node.userData.person = person;
      universe.add(node);
      nodeMeshes.push(node);

      const halo = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 18, 18),
        new THREE.MeshBasicMaterial({ color: person.color, transparent: true, opacity: 0.12 }),
      );
      halo.position.copy(node.position);
      universe.add(halo);
    });

    if (variant === "map") {
      const self = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 24, 24),
        new THREE.MeshBasicMaterial({ color: "#f5e8bd" }),
      );
      self.position.set(0, 0, 0);
      self.userData.person = { name: nickname, match: 100, isSelf: true };
      universe.add(self);
      nodeMeshes.push(self);
      const selfHalo = new THREE.Mesh(
        new THREE.SphereGeometry(0.19, 20, 20),
        new THREE.MeshBasicMaterial({ color: "#f5e8bd", transparent: true, opacity: 0.13 }),
      );
      universe.add(selfHalo);

      const linePoints = [];
      people.forEach((person) => {
        linePoints.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(...person.position));
      });
      people.forEach((person, index) => {
        const next = people[(index + 2) % people.length];
        if (index < people.length / 2) {
          linePoints.push(new THREE.Vector3(...person.position), new THREE.Vector3(...next.position));
        }
      });
      const links = new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(linePoints),
        new THREE.LineBasicMaterial({ color: "#9eadd0", transparent: true, opacity: 0.24 }),
      );
      universe.add(links);
    } else {
      const linePoints = [];
      people.forEach((person, index) => {
        const here = nodeMeshes[index].position;
        const there = nodeMeshes[(index + 3) % people.length].position;
        linePoints.push(here.clone(), there.clone());
      });
      universe.add(new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(linePoints),
        new THREE.LineBasicMaterial({ color: "#9ea8c4", transparent: true, opacity: 0.22 }),
      ));
    }

    const starPositions = [];
    let seed = 7241;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let index = 0; index < 140; index += 1) {
      starPositions.push((random() - 0.5) * 7, (random() - 0.5) * 5, (random() - 0.5) * 3);
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.Float32BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({
        color: variant === "map" ? "#dce3f2" : "#8293c9",
        size: variant === "map" ? 0.025 : 0.032,
        transparent: true,
        opacity: variant === "map" ? 0.55 : 0.6,
        sizeAttenuation: true,
      }),
    );
    universe.add(stars);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let animationFrame = 0;
    let dragging = false;
    let pointerStart = null;
    let pointerMoved = false;
    let hovered = null;

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    const updatePointer = (event) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
    };
    const handlePointerDown = (event) => {
      dragging = true;
      pointerStart = { x: event.clientX, y: event.clientY };
      pointerMoved = false;
      canvas.setPointerCapture(event.pointerId);
    };
    const handlePointerMove = (event) => {
      if (dragging && pointerStart) {
        const deltaX = event.clientX - pointerStart.x;
        const deltaY = event.clientY - pointerStart.y;
        if (Math.hypot(deltaX, deltaY) > 2) pointerMoved = true;
        universe.rotation.y += deltaX * 0.006;
        universe.rotation.x += deltaY * 0.004;
        pointerStart = { x: event.clientX, y: event.clientY };
        setTooltip(null);
        return;
      }
      if (variant !== "map") return;
      updatePointer(event);
      raycaster.setFromCamera(pointer, camera);
      const target = raycaster.intersectObjects(nodeMeshes).find((hit) => !hit.object.userData.person.isSelf);
      hovered = target?.object ?? null;
      canvas.style.cursor = hovered ? "pointer" : "grab";
      if (target) {
        const bounds = canvas.getBoundingClientRect();
        setTooltip({
          person: target.object.userData.person,
          x: event.clientX - bounds.left,
          y: event.clientY - bounds.top,
        });
      } else {
        setTooltip(null);
      }
    };
    const handlePointerUp = (event) => {
      dragging = false;
      pointerStart = null;
      if (pointerMoved || variant !== "map") return;
      updatePointer(event);
      raycaster.setFromCamera(pointer, camera);
      const target = raycaster.intersectObjects(nodeMeshes).find((hit) => !hit.object.userData.person.isSelf);
      if (target) onSelectRef.current?.(target.object.userData.person.name);
    };
    const handlePointerLeave = () => {
      if (!dragging) {
        hovered = null;
        setTooltip(null);
      }
    };
    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    canvas.addEventListener("pointercancel", handlePointerLeave);

    const clock = new THREE.Clock();
    const render = () => {
      const elapsed = clock.getElapsedTime();
      if (!dragging) {
        universe.rotation.y += variant === "hero" ? 0.0014 : 0.0007;
        universe.rotation.x += (variant === "hero" ? -0.08 : -0.11) * 0.002;
      }
      nodeMeshes.forEach((node) => {
        if (node !== hovered && node.userData.person.name !== selectedNameRef.current) {
          node.scale.setScalar(node.userData.person.isSelf ? 1 : 0.82 + (node.userData.person.match ?? 75) / 180);
        } else if (node.userData.person.name === selectedNameRef.current || node === hovered) {
          node.scale.setScalar(1.45);
        }
      });
      stars.rotation.y = Math.sin(elapsed * 0.11) * 0.025;
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(render);
    };
    render();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerup", handlePointerUp);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("pointercancel", handlePointerLeave);
      scene.traverse((object) => {
        object.geometry?.dispose();
        if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
        else object.material?.dispose();
      });
      renderer.dispose();
    };
  }, [people, nickname, variant]);

  return (
    <div className={`universe-render ${variant === "hero" ? "hero-render" : ""}`}>
      <canvas
        ref={canvasRef}
        className={`webgl-canvas ${variant === "hero" ? "hero-canvas" : "map-canvas"}`}
        aria-label={variant === "map" ? "나와 취향이 가까운 사람들을 보여주는 3D 지도" : "취향을 공유하는 사람들의 3D 미리보기"}
      />
      {webglFailed && (
        <div className="webgl-fallback" role="status">
          이 브라우저에서는 WebGL을 사용할 수 없어요.
        </div>
      )}
      {variant === "map" && tooltip && (
        <div className="node-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>
          {tooltip.person.name} · {tooltip.person.match}%
          <span>{tooltip.person.bio}</span>
        </div>
      )}
    </div>
  );
}

function Brand() {
  return (
    <a className="brand" href="#" aria-label="mingle 홈">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span>mingle<span className="brand-period">.</span></span>
    </a>
  );
}

function App() {
  const [screen, setScreen] = useState("hero");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [profile, setProfile] = useState(null);
  const [people, setPeople] = useState([]);
  const [selectedName, setSelectedName] = useState(null);
  const [storageWarning, setStorageWarning] = useState("");

  const currentQuestion = questions[questionIndex];
  const taste = getTaste(answers);

  const startQuiz = () => {
    setAnswers(Array(questions.length).fill(null));
    setQuestionIndex(0);
    setScreen("quiz");
  };

  const chooseAnswer = (answer) => {
    const nextAnswers = [...answers];
    nextAnswers[questionIndex] = { traits: answer[1] };
    setAnswers(nextAnswers);
    if (questionIndex === questions.length - 1) {
      setScreen("profile");
    } else {
      setQuestionIndex(questionIndex + 1);
    }
  };

  const finishProfile = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nextProfile = {
      nickname: formData.get("nickname").trim(),
      bio: formData.get("bio").trim(),
      traits: taste,
    };
    setProfile(nextProfile);
    setPeople(rankPeople(taste));
    setSelectedName(null);
    setStorageWarning("");
    try {
      window.localStorage.setItem("mingle-profile", JSON.stringify(nextProfile));
    } catch (error) {
      console.error("프로필을 이 브라우저에 저장하지 못했습니다.", error);
      setStorageWarning("브라우저 저장 공간을 사용할 수 없어 프로필은 이번 화면에서만 유지돼요.");
    }
    setScreen("map");
  };

  const returnHome = () => {
    setProfile(null);
    setPeople([]);
    setStorageWarning("");
    setAnswers(Array(questions.length).fill(null));
    setQuestionIndex(0);
    setScreen("hero");
  };

  return (
    <>
      <header className="topbar">
        <Brand />
        <div className="topbar-note"><span className="status-dot" /> 취향으로 연결되는 작은 우주</div>
        {screen !== "hero" && (
          <button className="text-button" type="button" onClick={returnHome}>처음으로</button>
        )}
      </header>

      <main>
        {screen === "hero" && (
          <section className="screen hero-screen">
            <div className="hero-copy">
              <div className="eyebrow"><span>YOUR PEOPLE, YOUR UNIVERSE</span><span className="eyebrow-line" /></div>
              <h1>취향이 닿는 곳에서,<br /><span>사람을 만나다.</span></h1>
              <p className="hero-description">좋아하는 것에 답하다 보면<br />나와 비슷한 결을 가진 사람들이 보여요.</p>
              <button className="primary-button" type="button" onClick={startQuiz}>내 취향 탐색하기 <span aria-hidden="true">↗</span></button>
              <div className="hero-footnote"><span>10개의 가벼운 질문</span><span className="footnote-divider" /><span>약 2분</span></div>
            </div>
            <div className="hero-art" aria-label="취향을 공유하는 사람들의 3D 미리보기">
              <TasteUniverse people={samplePeople} nickname="" variant="hero" selectedName={null} />
              <div className="hero-orbit-label orbit-label-one"><span className="label-dot dot-coral" />영화와 밤 산책</div>
              <div className="hero-orbit-label orbit-label-two"><span className="label-dot dot-blue" />조용한 대화</div>
              <div className="hero-orbit-label orbit-label-three"><span className="label-dot dot-lime" />새로운 곳 탐험</div>
              <div className="hero-caption">YOUR TASTE, IN ORBIT <span>✳</span></div>
            </div>
            <div className="hero-bottom"><span>01 — 03</span><span>SCROLL TO DISCOVER</span><span>SEOUL · EVERYWHERE</span></div>
          </section>
        )}

        {screen === "quiz" && (
          <section className="screen quiz-screen">
            <div className="quiz-topline">
              <button
                className="back-button"
                type="button"
                aria-label="이전 질문"
                onClick={() => questionIndex > 0 ? setQuestionIndex(questionIndex - 1) : setScreen("hero")}
              >←</button>
              <div className="progress-copy">
                <span>{String(questionIndex + 1).padStart(2, "0")}</span>
                <span className="progress-slash">/</span><span>{questions.length}</span>
              </div>
              <span className="quiz-time">JUST GO WITH YOUR GUT</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} /></div>
            <div className="question-layout">
              <div className="question-aside">
                <span className="section-index">A LITTLE ABOUT YOU</span>
                <div className="aside-orbit" aria-hidden="true"><span /><span /><span /><b>✳</b></div>
                <p>정답은 없어요.<br />끌리는 쪽을 골라주세요.</p>
              </div>
              <div className="question-content">
                <div className="question-category">{currentQuestion.category}</div>
                <h2>{currentQuestion.title}</h2>
                <p className="question-hint">하나만 골라주세요. 너무 오래 고민하지 않아도 괜찮아요.</p>
                <div className="answer-grid">
                  {currentQuestion.answers.map(([label, answerTraits], index) => (
                    <button className="answer-option" key={label} type="button" onClick={() => chooseAnswer([label, answerTraits])}>
                      <span className="answer-letter">{String.fromCharCode(65 + index)}</span>
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="quiz-footer"><span>YOUR TASTE IS TAKING SHAPE</span><span>mingle<span className="brand-period">.</span></span></div>
          </section>
        )}

        {screen === "profile" && (
          <section className="screen profile-screen">
            <div className="profile-heading">
              <div className="eyebrow"><span>ONE LAST THING</span><span className="eyebrow-line" /></div>
              <h2>이제 당신을<br /><span>지도에 놓아볼게요.</span></h2>
              <p>사람들이 당신을 알아볼 수 있도록 이름과 한 줄 소개를 적어주세요.</p>
            </div>
            <form className="profile-form" onSubmit={finishProfile}>
              <label htmlFor="nickname">어떻게 불러드릴까요?</label>
              <input id="nickname" name="nickname" type="text" maxLength="16" placeholder="닉네임 (최대 16자)" required />
              <label htmlFor="bio">요즘 가장 좋아하는 건요?</label>
              <input id="bio" name="bio" type="text" maxLength="60" placeholder="예: 일요일 아침의 느긋한 커피" required />
              <button className="primary-button form-submit" type="submit">내 취향 지도 만들기 <span aria-hidden="true">↗</span></button>
              <p className="privacy-note"><span aria-hidden="true">◈</span> 이 데모에서는 입력한 정보가 이 브라우저에만 저장돼요.</p>
              {storageWarning && <p className="storage-warning" role="status">{storageWarning}</p>}
            </form>
          </section>
        )}

        {screen === "map" && profile && (
          <section className="screen map-screen">
            <div className="map-heading">
              <div>
                <div className="eyebrow"><span>YOUR TASTE UNIVERSE</span><span className="eyebrow-line" /></div>
                <h2>{profile.nickname}의 취향과 닮은<br /><span>사람들을 발견했어요.</span></h2>
              </div>
              <div className="map-instructions"><span className="instruction-icon">↗</span><span>드래그해서 둘러보고<br />점에 가까이 가보세요</span></div>
            </div>
            <div className="map-layout">
              <div className="universe-card">
                <TasteUniverse
                  people={people}
                  nickname={profile.nickname}
                  variant="map"
                  selectedName={selectedName}
                  onSelect={setSelectedName}
                />
                <div className="universe-vignette" aria-hidden="true" />
                <div className="universe-label universe-label-top"><span className="label-dot dot-coral" />생각보다 가까운 우리</div>
                <div className="universe-coordinates">TASTE MAP <span>·</span> 3D VIEW</div>
                <div className="universe-legend"><span><i className="legend-self" />나</span><span><i className="legend-people" />사람들</span><span><i className="legend-link" />취향의 연결</span></div>
              </div>
              <aside className="people-panel">
                <div className="panel-heading">
                  <div><span className="section-index">CLOSE IN ORBIT</span><h3>가까운 사람들</h3></div>
                  <span className="people-count">{String(people.length).padStart(2, "0")}</span>
                </div>
                <p className="panel-description">취향의 거리가 가까운 순서예요.</p>
                <div className="people-list">
                  {people.map((person) => (
                    <button
                      className={`person-row ${selectedName === person.name ? "selected" : ""}`}
                      data-person={person.name}
                      key={person.name}
                      type="button"
                      onClick={() => setSelectedName(person.name)}
                    >
                      <span className="person-avatar" style={{ background: person.color }}>{person.name.slice(1)}</span>
                      <span><span className="person-name">{person.name} · {person.age}</span><span className="person-tagline">{person.bio}</span></span>
                      <span className="person-match">{person.match}%</span>
                    </button>
                  ))}
                </div>
                <div className="demo-notice"><span>i</span><p>지금은 분위기를 살펴보는 데모예요. 지도에 나타나는 프로필은 샘플 데이터이며 다른 사용자에게 공개되지 않아요.</p></div>
                {storageWarning && <p className="storage-warning map-storage-warning" role="status">{storageWarning}</p>}
              </aside>
            </div>
            <div className="map-bottom"><span>SCROLL · DRAG · DISCOVER</span><button className="restart-button" type="button" onClick={startQuiz}>취향 다시 알아보기 ↗</button></div>
          </section>
        )}
      </main>
      <footer className="site-footer"><span>© 2025 MINGLE STUDIO</span><span>MADE OF LITTLE THINGS WE LOVE <b>✳</b></span></footer>
    </>
  );
}

export default App;
