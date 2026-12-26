(function () {
      const IMAGES = {
        hero: "assets/images/hero-jinxia.jpg",
        avatar: "assets/images/avatar.jpg",
        bondi: "assets/images/showcase-bondi.jpg",
        book: "assets/images/showcase-book.jpg",
        cd: "assets/images/showcase-cd.jpg"
      };

      const JP_GREETINGS = [
        { jp: "ようこそ！雲と光が流れる小さなデスクトップへ。ゆっくりしていってね。", zh: "欢迎来到飘着云与光的小小桌面，慢慢逛吧" },
        { jp: "こんにちは！今日もいい天気ですね。お気に入りの音楽と一緒にどうぞ。", zh: "你好呀！今天天气真不错，配着喜欢的音乐逛吧" },
        { jp: "いらっしゃいませ。ここは記憶とアイデアの小さな引き出しです。", zh: "欢迎光临，这里是存放记忆与灵感的小抽屉" },
        { jp: "おかえりなさい！好きなページをひらいていってね。", zh: "欢迎回来！打开你喜欢的页面看看吧" }
      ];

      const ESSAYS = [
        {
          id: "e1",
          tag: "随笔",
          tagClass: "tag-blue",
          date: "2026-12-26",
          title: "冬天傍晚与蓝色桌面",
          excerpt: "冬天傍晚的窗户上有一层薄薄的雾，泡了一杯热柚子茶，决定把自己的主页搭成千禧年的蓝色桌面……",
          body: "冬天傍晚的窗户上有一层薄薄的雾，泡了一杯热柚子茶，决定把自己的主页搭成千禧年的蓝色桌面。\n\n拉丝银灰的窗口边框、圆润泛光的 Aqua 蓝色按钮，还有淡绿色液晶屏上跳动的小节拍——每次看到这样的界面，都会让人想起以前打开电脑听歌、写日记的安心感。\n\n（这段是占位随笔，你确认风格后可以直接换成自己的文章！）"
        },
        {
          id: "e2",
          tag: "开发",
          tagClass: "tag-silver",
          date: "2026-12-18",
          title: "关于 Patina 配色笔记",
          excerpt: "如何把 OS X 经典的冰蓝、细条纹与鼠尾草 LCD 绿融合在一个清爽的网页里。",
          body: "参考 Patina 的桌面视觉，提取了三组核心色彩：\n\n1. 天空蓝壁纸与 Aqua 高光蓝，承担视觉呼吸感与选中态提示；\n2. 银灰拉丝渐变与极细横纹，勾勒出秩序感十足的窗口骨架；\n3. 复古液晶屏的淡豆绿底色，让播放器与实时时钟显得特别灵动。"
        },
        {
          id: "e3",
          tag: "读书札记",
          tagClass: "tag-mint",
          date: "2026-12-05",
          title: "《午后蓝调设计札记》摘录",
          excerpt: "好的界面不是把所有东西塞满，而是留出像窗边阳光一样柔软的空白。",
          body: "「好的界面不是把所有东西塞满，而是留出像窗边阳光一样柔软的空白。」\n\n读到这一句时，窗外正好有云移过。个人主页本来就不必像商业网站那样严肃，能装下一点自己喜欢的小贴纸、一句日语问候和常听的旋律，就已经很棒了。"
        }
      ];

      const ITEMS = [
        {
          id: "s1",
          category: "web",
          badge: "网页",
          badgeClass: "tag-blue",
          title: "Bondi Blue UI",
          desc: "透明冰蓝与拉丝金属质感界面实验",
          cover: IMAGES.bondi,
          showcase: true,
          body: "一组以千禧年 Bondi Blue 亚克力与拉丝铝为灵感的组件实验，包含水滴高光按钮、红黄绿交通灯标题栏与细腻的网格背景。"
        },
        {
          id: "s2",
          category: "note",
          badge: "在读",
          badgeClass: "tag-mint",
          title: "午后书桌札记",
          desc: "关于阅读、气泡水与有线耳机的安静记录",
          cover: IMAGES.book,
          showcase: true,
          body: "当前进度：第 4 章。记录了最近喜欢的纸质书片段与适合在午后循环播放的轻音乐。"
        },
        {
          id: "s3",
          category: "collect",
          badge: "收藏",
          badgeClass: "tag-cream",
          title: "Silver CD Player",
          desc: "带淡绿液晶屏的银色便携 CD 机",
          cover: IMAGES.cd,
          showcase: true,
          body: "很喜欢这种带一点圆润弧度与淡绿色 LCD 背光的便携播放器，这也是页面左侧 SOUND 小窗口的灵感来源。"
        },
        {
          id: "a4",
          category: "web",
          badge: "网页",
          badgeClass: "tag-blue",
          title: "Jinxia9 主页 v1",
          desc: "GitHub Pages 单文件预览原型",
          icon: "🌐",
          showcase: false,
          body: "计划部署在 github.com/Jinxia9 的个人主页。预览确认后可按 index.html、assets/css、assets/js、data/ 的清晰多文件结构拆分。"
        },
        {
          id: "a5",
          category: "note",
          badge: "札记",
          badgeClass: "tag-silver",
          title: "日语日常问候集",
          desc: "收集了几句适合放在主页的温柔开场白",
          icon: "📝",
          showcase: false,
          body: "首页顶部保留了一句最喜欢的日语欢迎语：「いらっしゃいませ。ここは記憶とアイデアの小さな引き出しです。」"
        },
        {
          id: "a6",
          category: "collect",
          badge: "收藏",
          badgeClass: "tag-cream",
          title: "無人の島 - TRUE",
          desc: "已直接内嵌到左侧 SOUND 播放器的主页 BGM",
          icon: "💿",
          showcase: false,
          body: "主页左侧 SOUND 小窗口已直接内嵌《無人の島》（演唱：TRUE），支持播放/暂停、拖动进度条与单曲循环。"
        }
      ];

      const TRACKS = [
        { title: "Bondi Blue", dur: "1:04", notes: [261.63, 329.63, 392.00, 493.88] },
        { title: "Brushed Metal", dur: "1:00", notes: [220.00, 261.63, 329.63, 392.00] },
        { title: "Bubblegum Gel", dur: "1:04", notes: [293.66, 349.23, 440.00, 523.25] },
        { title: "Lime Jelly", dur: "1:12", notes: [246.94, 329.63, 392.00, 493.88] },
        { title: "Tangerine Sky", dur: "1:00", notes: [261.63, 349.23, 440.00, 587.33] }
      ];

      const VIEW_LABELS = {
        home: "首页",
        archive: "仓库",
        essays: "随笔",
        calendar: "日历",
        about: "About Me",
        reader: "正文"
      };

      const state = {
        view: "home",
        history: ["home"],
        archiveFilter: "all",
        greetingIdx: 0,
        motionOn: true,
        trackIdx: 0,
        isPlaying: false,
        calYear: 2026,
        calMonth: 11, // 0-indexed -> Dec
        calSelected: "2026-12-26",
        memos: {
          "2026-12-26": "搭好了 Jinxia9 主页的第一版 Patina 冰蓝预览 ✦"
        },
        modalList: [],
        modalIdx: 0,
        readerList: [],
        readerIdx: 0,
        readerReturnView: "home"
      };

      try {
        const saved = localStorage.getItem("jinxia9_memos");
        if (saved) state.memos = Object.assign({}, state.memos, JSON.parse(saved));
      } catch (e) {}

      let audioCtx = null;
      let synthTimer = null;
      let toastTimer = null;

      function $(id) { return document.getElementById(id); }

      function showToast(msg) {
        const t = $("toast");
        t.textContent = msg;
        t.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => t.classList.remove("show"), 2000);
      }

      function safeCopy(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast("已复制本页链接")).catch(() => fallbackCopy(text));
        } else {
          fallbackCopy(text);
        }
      }
      function fallbackCopy(text) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          showToast("已复制本页链接");
        } catch (e) {
          showToast("请手动复制地址栏链接");
        }
        document.body.removeChild(ta);
      }

      function updateClock() {
        const now = new Date();
        const pad = (n) => String(n).padStart(2, "0");
        $("liveClock").textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
        $("osClock").textContent = `${pad(now.getMonth() + 1)}/${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
        $("homeCalDate").textContent = `${now.getMonth() + 1} 月 ${now.getDate()} 日`;
      }

      function navigate(view, pushHistory = true) {
        if (!VIEW_LABELS[view]) return;
        state.view = view;
        if (pushHistory && state.history[state.history.length - 1] !== view) {
          state.history.push(view);
        }
        document.querySelectorAll(".view-section").forEach(el => {
          el.classList.toggle("active", el.id === `view-${view}`);
        });
        const activeNav = view === "reader" ? (state.readerReturnView || "home") : view;
        document.querySelectorAll("#sideMenu .menu-item-btn").forEach(btn => {
          btn.classList.toggle("active", btn.dataset.nav === activeNav);
        });
        document.querySelectorAll(".os-dock .dock-btn[data-nav]").forEach(btn => {
          btn.classList.toggle("active", btn.dataset.nav === view);
        });
        $("breadcrumb").textContent = `Jinxia9 / ${VIEW_LABELS[view]}`;
        try { history.replaceState(null, "", `#${view}`); } catch (e) {}
        if (view === "calendar") renderCalendar();
        window.scrollTo({ top: 0, behavior: state.motionOn ? "smooth" : "auto" });
      }

      function renderUpdates() {
        const html = ESSAYS.map((e, i) => `
          <li>
            <button type="button" class="update-item" data-essay-idx="${i}">
              <span class="update-meta">
                <span class="tag-pill ${e.tagClass}">${e.tag}</span>
                <span>${e.date}</span>
              </span>
              <span class="update-title"><span>${e.title}</span><span>↗</span></span>
            </button>
          </li>
        `).join("");
        $("recentUpdatesList").innerHTML = html;
        $("allEssaysList").innerHTML = ESSAYS.map((e, i) => `
          <li>
            <button type="button" class="update-item" data-essay-idx="${i}">
              <span class="update-meta">
                <span class="tag-pill ${e.tagClass}">${e.tag}</span>
                <span>${e.date}</span>
              </span>
              <span class="update-title"><span>${e.title}</span><span>阅读 ↗</span></span>
              <span style="font-size:12px;color:#5b6878;">${e.excerpt}</span>
            </button>
          </li>
        `).join("");
        document.querySelectorAll("[data-essay-idx]").forEach(btn => {
          btn.addEventListener("click", () => {
            openReader(ESSAYS.map(x => ({
              title: x.title,
              meta: `${x.tag} · ${x.date}`,
              body: x.body,
              cover: ""
            })), Number(btn.dataset.essayIdx), "essays", "随笔正文");
          });
        });
      }

      function renderShowcase() {
        const list = ITEMS.filter(x => x.showcase);
        $("showcaseGrid").innerHTML = list.map((item, idx) => `
          <button type="button" class="showcase-card" data-showcase-idx="${idx}">
            <img src="${item.cover}" alt="${item.title}" />
            <div class="showcase-info">
              <div class="showcase-name">${item.title}</div>
              <span class="tag-pill ${item.badgeClass} showcase-badge">${item.badge}</span>
            </div>
          </button>
        `).join("");
        document.querySelectorAll("[data-showcase-idx]").forEach(btn => {
          btn.addEventListener("click", () => {
            openReader(list.map(x => ({
              title: x.title,
              meta: x.badge,
              body: x.body,
              cover: x.cover || ""
            })), Number(btn.dataset.showcaseIdx), "archive", "展柜详情");
          });
        });
      }

      function renderArchive() {
        const filtered = state.archiveFilter === "all"
          ? ITEMS
          : ITEMS.filter(x => x.category === state.archiveFilter);
        $("archiveGrid").innerHTML = filtered.map((item, idx) => `
          <button type="button" class="archive-card" data-arch-idx="${idx}">
            ${item.cover
              ? `<img src="${item.cover}" alt="${item.title}" />`
              : `<div class="archive-icon-box" aria-hidden="true">${item.icon || "📁"}</div>`}
            <div class="archive-card-body">
              <span class="tag-pill ${item.badgeClass}" style="margin-bottom:4px;">${item.badge}</span>
              <div class="archive-title">${item.title}</div>
              <div class="archive-desc">${item.desc}</div>
            </div>
          </button>
        `).join("");
        document.querySelectorAll("[data-arch-idx]").forEach(btn => {
          btn.addEventListener("click", () => {
            openReader(filtered.map(x => ({
              title: x.title,
              meta: x.badge,
              body: x.body,
              cover: x.cover || ""
            })), Number(btn.dataset.archIdx), "archive", "仓库详情");
          });
        });
      }

      const CAL_STORAGE_KEY = "jinxia9_calendar_events_v1";
      const CAL_CATEGORIES = [
        { id: "life", label: "生活", pillClass: "tag-mint" },
        { id: "study", label: "学习", pillClass: "tag-blue" },
        { id: "work", label: "工作", pillClass: "tag-silver" },
        { id: "create", label: "创作", pillClass: "tag-cream" }
      ];
      const CAL_NOTE_TYPES = {
        text: "普通文本",
        address: "地址",
        todo: "待办"
      };

      const DEFAULT_CAL_EVENTS = [
        {
          id: "evt_seed_1",
          kind: "schedule",
          title: "整理 Patina 主页第一版视觉",
          date: "2026-12-26",
          allDay: false,
          startTime: "19:30",
          endTime: "21:00",
          category: "create",
          noteType: "todo",
          noteText: "",
          todos: [
            { id: "t1", text: "确认十字绣头图细节", done: true },
            { id: "t2", text: "准备要放到仓库的作品链接", done: false },
            { id: "t3", text: "测试手机端月历布局", done: false }
          ]
        },
        {
          id: "evt_seed_2",
          kind: "ddl",
          title: "日语语法笔记整理截止",
          date: "2026-12-29",
          allDay: true,
          startTime: "",
          endTime: "",
          category: "study",
          noteType: "text",
          noteText: "示例 DDL：可在详情查看，点击日期格与月度汇总均可区分显示。",
          todos: []
        },
        {
          id: "evt_seed_3",
          kind: "schedule",
          title: "周末咖啡馆看书",
          date: "2026-12-27",
          allDay: false,
          startTime: "14:00",
          endTime: "16:30",
          category: "life",
          noteType: "address",
          noteText: "静安区示例路 88 号 2F 靠窗位（仅记录地址，不接入地图）",
          todos: []
        }
      ];

      state.calEvents = [];
      state.calSelectedCategories = []; // empty means show all
      state.calActiveDetailId = null;
      state.calEditingId = null;
      state.calDeletingId = null;
      state.calIsSaving = false;
      state.calDraftTodos = [];
      state.calRenderToken = 0;

      function getCatMeta(catId) {
        return CAL_CATEGORIES.find(c => c.id === catId) || { id: catId, label: catId || "未分类", pillClass: "tag-silver" };
      }

      function escapeHtml(str) {
        return String(str == null ? "" : str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      function loadCalendarEvents() {
        $("calLoadError").classList.remove("show");
        $("calLoadingBar").classList.add("show");
        try {
          const raw = localStorage.getItem(CAL_STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
              state.calEvents = parsed;
            } else {
              throw new Error("格式异常");
            }
          } else {
            // Seed non-destructively from existing legacy jinxia9_memos if present
            const seeded = DEFAULT_CAL_EVENTS.map(e => ({ ...e, todos: (e.todos || []).map(t => ({ ...t })) }));
            Object.keys(state.memos || {}).forEach((ds, i) => {
              const txt = String(state.memos[ds] || "").trim();
              if (!txt) return;
              seeded.push({
                id: `evt_memo_${i}_${ds}`,
                kind: "schedule",
                title: txt.slice(0, 24) + (txt.length > 24 ? "…" : ""),
                date: ds,
                allDay: true,
                startTime: "",
                endTime: "",
                category: "life",
                noteType: "text",
                noteText: txt,
                todos: []
              });
            });
            state.calEvents = seeded;
            saveCalendarEvents(seeded);
          }
        } catch (err) {
          $("calLoadError").innerHTML = `读取日历数据时出错，请重试。<button type="button" class="aqua-btn" id="calRetryLoadBtn" style="margin-left:8px;height:22px;">重试</button>`;
          $("calLoadError").classList.add("show");
          setTimeout(() => {
            const rb = $("calRetryLoadBtn");
            if (rb) rb.addEventListener("click", () => { loadCalendarEvents(); renderCalendar(); });
          }, 0);
        } finally {
          setTimeout(() => $("calLoadingBar").classList.remove("show"), 120);
        }
      }

      function saveCalendarEvents(events) {
        try {
          localStorage.setItem(CAL_STORAGE_KEY, JSON.stringify(events));
          return { ok: true };
        } catch (err) {
          return { ok: false, error: "本地存储不可用或空间已满，当前改动未能持久化保存。" };
        }
      }

      function getFilteredCalEvents() {
        if (!state.calSelectedCategories.length) return state.calEvents.slice();
        return state.calEvents.filter(ev => state.calSelectedCategories.includes(ev.category));
      }

      function sortCalEvents(list) {
        return list.slice().sort((a, b) => {
          if (a.date !== b.date) return a.date.localeCompare(b.date);
          if (a.allDay !== b.allDay) return a.allDay ? -1 : 1;
          return (a.startTime || "").localeCompare(b.startTime || "");
        });
      }

      function formatEventTime(ev) {
        if (ev.allDay || (!ev.startTime && !ev.endTime)) return "全天";
        if (ev.startTime && ev.endTime) return `${ev.startTime}–${ev.endTime}`;
        return ev.startTime || ev.endTime;
      }

      function formatDdlCountdown(ev) {
        const now = new Date();
        const pad = (n) => String(n).padStart(2, "0");
        const todayStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
        const parts = (ev.date || todayStr).split("-").map(Number);
        if (parts.length !== 3 || parts.some(isNaN)) return { text: "", overdue: false };

        if (ev.date === todayStr) {
          let target;
          if (!ev.allDay && ev.endTime && /^\d{2}:\d{2}$/.test(ev.endTime)) {
            const [hh, mm] = ev.endTime.split(":").map(Number);
            target = new Date(parts[0], parts[1] - 1, parts[2], hh, mm, 0);
          } else {
            target = new Date(parts[0], parts[1] - 1, parts[2], 23, 59, 59);
          }
          const diffMs = target.getTime() - now.getTime();
          if (diffMs <= 0) return { text: "已截止", overdue: true };
          const totalMins = Math.max(1, Math.floor(diffMs / 60000));
          const hrs = Math.floor(totalMins / 60);
          const mins = totalMins % 60;
          return { text: `剩余${hrs}小时${mins}分钟`, overdue: false };
        }

        const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
        const ddlStart = new Date(parts[0], parts[1] - 1, parts[2]).getTime();
        const dayDiff = Math.round((ddlStart - todayStart) / 86400000);
        if (dayDiff > 0) return { text: `剩余${dayDiff}天`, overdue: false };
        return { text: `已逾期${Math.abs(dayDiff)}天`, overdue: true };
      }

      function renderCalFilters() {
        state.calSelectedCategories = [];
      }

      function renderCalEntryCard(ev) {
        const isDdl = ev.kind === "ddl";
        const kindLabel = isDdl ? "▲ DDL" : "● 日程";
        const cd = isDdl ? formatDdlCountdown(ev) : null;
        const noteTag = ev.noteType === "todo"
          ? `待办 ${(ev.todos || []).filter(t => t.done).length}/${(ev.todos || []).length}`
          : (ev.noteType === "address" ? "地址" : "");
        return `
          <button type="button" class="cal-entry-card ${isDdl ? "is-ddl" : "is-schedule"}" data-cal-ev-id="${escapeHtml(ev.id)}">
            <span class="cal-entry-top">
              <span>${kindLabel} · ${escapeHtml(formatEventTime(ev))}</span>
            </span>
            <span class="cal-entry-title-row">
              <span class="cal-entry-title">${escapeHtml(ev.title)}</span>
              ${cd && cd.text ? `<span class="cal-ddl-countdown ${cd.overdue ? "overdue" : ""}">${escapeHtml(cd.text)}</span>` : ""}
            </span>
            ${noteTag ? `<span style="font-size:11px;color:#5c6f85;">${escapeHtml(noteTag)}</span>` : ""}
          </button>
        `;
      }

      function bindCalEventCardClicks(container) {
        container.querySelectorAll("[data-cal-ev-id]").forEach(btn => {
          btn.addEventListener("click", () => openCalDetail(btn.dataset.calEvId));
        });
      }

      function ensureValidSelectedDateForMonth(y, m) {
        const prefix = `${y}-${String(m + 1).padStart(2, "0")}-`;
        if (state.calSelected && state.calSelected.startsWith(prefix)) return;
        const daysInMonth = new Date(y, m + 1, 0).getDate();
        const prevDay = parseInt((state.calSelected || "2026-12-01").split("-")[2], 10) || 1;
        const clamped = Math.min(prevDay, daysInMonth);
        state.calSelected = `${prefix}${String(clamped).padStart(2, "0")}`;
      }

      function renderCalendar() {
        const token = ++state.calRenderToken;
        if (token !== state.calRenderToken) return;

        renderCalFilters();

        const y = state.calYear;
        const m = state.calMonth;
        ensureValidSelectedDateForMonth(y, m);
        const monthPrefix = `${y}-${String(m + 1).padStart(2, "0")}`;

        $("calMonthTitle").textContent = `${y} 年 ${m + 1} 月`;
        $("calSelectedChip").textContent = `已选：${state.calSelected}`;
        $("calSelectedLabel").textContent = `${state.calSelected} 当天安排`;

        const filtered = getFilteredCalEvents();
        const hasFilter = state.calSelectedCategories.length > 0;
        const noDataAtAll = state.calEvents.length === 0;

        // Monday-first weekday headers
        const dows = ["一", "二", "三", "四", "五", "六", "日"];
        let gridHtml = dows.map(d => `<div class="cal-dow">${d}</div>`).join("");
        const jsFirst = new Date(y, m, 1).getDay(); // 0=Sun..6=Sat
        const leadingBlanks = (jsFirst + 6) % 7; // Mon=0..Sun=6
        const daysInMonth = new Date(y, m + 1, 0).getDate();

        const now = new Date();
        const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

        for (let i = 0; i < leadingBlanks; i++) {
          gridHtml += `<div class="cal-cell empty" aria-hidden="true"></div>`;
        }
        for (let d = 1; d <= daysInMonth; d++) {
          const ds = `${monthPrefix}-${String(d).padStart(2, "0")}`;
          const cls = ["cal-cell"];
          if (ds === todayStr) cls.push("today");
          if (ds === state.calSelected) cls.push("selected");
          const dayItems = sortCalEvents(filtered.filter(ev => ev.date === ds));
          const shown = dayItems.slice(0, 2);
          const extra = dayItems.length - shown.length;
          const previewHtml = shown.map(ev => {
            const isDdl = ev.kind === "ddl";
            const prefixTxt = isDdl ? "▲ " : "";
            return `<span class="cal-preview-item ${isDdl ? "is-ddl" : ""}">${prefixTxt}${escapeHtml(ev.title)}</span>`;
          }).join("") + (extra > 0 ? `<span class="cal-preview-more">+${extra} 条</span>` : "");

          gridHtml += `
            <button type="button" class="${cls.join(" ")}" data-date="${ds}" aria-label="${ds}">
              <span class="cal-day-head">
                <span>${d}</span>
                ${ds === todayStr ? `<span class="cal-today-tag">今</span>` : ""}
              </span>
              <span class="cal-preview-list">${previewHtml}</span>
            </button>
          `;
        }
        $("calGrid").innerHTML = gridHtml;
        $("calGrid").querySelectorAll(".cal-cell[data-date]").forEach(btn => {
          btn.addEventListener("click", () => {
            state.calSelected = btn.dataset.date;
            renderCalendar();
          });
        });

        // Selected day content
        const dayEvents = sortCalEvents(filtered.filter(ev => ev.date === state.calSelected));
        const daySchedules = dayEvents.filter(ev => ev.kind !== "ddl");
        const dayDdls = dayEvents.filter(ev => ev.kind === "ddl");
        const dayEl = $("calDayContent");

        if (!dayEvents.length) {
          dayEl.innerHTML = hasFilter && !noDataAtAll
            ? `<div class="cal-empty-box"><span>当前筛选条件下，这一天没有匹配安排。</span><button type="button" class="aqua-btn" id="calDayClearBtn">清除筛选</button></div>`
            : `<div class="cal-empty-box"><span>当天暂无安排，点击下方按钮新增日程。</span><button type="button" class="aqua-btn primary" id="calDayEmptyAddBtn">＋ 从当天新增日程</button></div>`;
          const clr = $("calDayClearBtn");
          if (clr) clr.addEventListener("click", () => { state.calSelectedCategories = []; renderCalendar(); });
          const addB = $("calDayEmptyAddBtn");
          if (addB) addB.addEventListener("click", () => openCalForm(null, state.calSelected));
        } else {
          let html = "";
          if (daySchedules.length) {
            html += `<div class="cal-sub-head">● 当天日程 (${daySchedules.length})</div>`;
            html += `<div class="cal-entry-list">${daySchedules.map(renderCalEntryCard).join("")}</div>`;
          }
          if (dayDdls.length) {
            html += `<div class="cal-sub-head" style="margin-top:8px;color:#825408;">▲ 当天 DDL (${dayDdls.length})</div>`;
            html += `<div class="cal-entry-list">${dayDdls.map(renderCalEntryCard).join("")}</div>`;
          }
          dayEl.innerHTML = html;
          bindCalEventCardClicks(dayEl);
        }

        // Monthly summary (separated clearly)
        const monthEvents = sortCalEvents(filtered.filter(ev => ev.date.startsWith(monthPrefix)));
        const monthSchedules = monthEvents.filter(ev => ev.kind !== "ddl");
        const monthDdls = monthEvents.filter(ev => ev.kind === "ddl");

        $("calSumScheduleCount").textContent = `${monthSchedules.length} 条`;
        $("calSumDdlCount").textContent = `${monthDdls.length} 条`;

        const sumSchEl = $("calSumSchedules");
        if (!monthSchedules.length) {
          sumSchEl.innerHTML = hasFilter && !noDataAtAll
            ? `<div class="cal-empty-box"><span>筛选后无匹配日程。</span><button type="button" class="aqua-btn" data-sum-clear="1">清除筛选</button></div>`
            : `<div class="cal-empty-box"><span>本月暂无日程安排。</span></div>`;
        } else {
          sumSchEl.innerHTML = monthSchedules.map(ev => {
            const cat = getCatMeta(ev.category);
            return `
              <button type="button" class="cal-entry-card is-schedule" data-cal-ev-id="${escapeHtml(ev.id)}">
                <span class="cal-entry-top">
                  <span>${escapeHtml(ev.date)} · ${escapeHtml(formatEventTime(ev))}</span>
                </span>
                <span class="cal-entry-title">${escapeHtml(ev.title)}</span>
              </button>
            `;
          }).join("");
          bindCalEventCardClicks(sumSchEl);
        }

        const sumDdlEl = $("calSumDdls");
        if (!monthDdls.length) {
          sumDdlEl.innerHTML = hasFilter && !noDataAtAll
            ? `<div class="cal-empty-box"><span>筛选后无匹配 DDL。</span><button type="button" class="aqua-btn" data-sum-clear="1">清除筛选</button></div>`
            : `<div class="cal-empty-box"><span>本月暂无 DDL 截止事项。</span></div>`;
        } else {
          sumDdlEl.innerHTML = monthDdls.map(ev => {
            const cat = getCatMeta(ev.category);
            const cd = formatDdlCountdown(ev);
            return `
              <button type="button" class="cal-entry-card is-ddl" data-cal-ev-id="${escapeHtml(ev.id)}">
                <span class="cal-entry-top">
                  <span>▲ 截止：${escapeHtml(ev.date)}</span>
                </span>
                <span class="cal-entry-title-row">
                  <span class="cal-entry-title">${escapeHtml(ev.title)}</span>
                  ${cd && cd.text ? `<span class="cal-ddl-countdown ${cd.overdue ? "overdue" : ""}">${escapeHtml(cd.text)}</span>` : ""}
                </span>
              </button>
            `;
          }).join("");
          bindCalEventCardClicks(sumDdlEl);
        }

        document.querySelectorAll("[data-sum-clear]").forEach(btn => {
          btn.addEventListener("click", () => { state.calSelectedCategories = []; renderCalendar(); });
        });
      }

      function openCalDetail(evId) {
        const ev = state.calEvents.find(x => x.id === evId);
        if (!ev) {
          state.calActiveDetailId = null;
          $("calDetailModal").classList.remove("open");
          return;
        }
        state.calActiveDetailId = ev.id;
        const cat = getCatMeta(ev.category);
        const isDdl = ev.kind === "ddl";
        $("calDetailHead").textContent = isDdl ? "▲ DDL 详情" : "● 日程详情";

        let noteHtml = "";
        if (ev.noteType === "todo") {
          const todos = ev.todos || [];
          noteHtml = todos.length
            ? `<div style="display:flex;flex-direction:column;gap:6px;margin-top:4px;">` +
              todos.map(t => `
                <label class="todo-item-row ${t.done ? "done" : ""}" style="cursor:pointer;">
                  <input type="checkbox" data-detail-todo-id="${escapeHtml(t.id)}" ${t.done ? "checked" : ""} />
                  <span class="todo-text">${escapeHtml(t.text)}</span>
                  <span class="todo-state-badge">${t.done ? "已完成" : "未完成"}</span>
                </label>
              `).join("") + `</div>`
            : `<div style="color:#65788c;font-size:12.5px;">暂无待办项</div>`;
        } else if (ev.noteType === "address") {
          noteHtml = `<div style="padding:8px 10px;border-radius:6px;background:#f4f8fd;border:1px solid #d1e0ef;font-size:13px;">📍 ${escapeHtml(ev.noteText || "未填写地址")}</div>`;
        } else {
          noteHtml = `<div style="white-space:pre-wrap;font-size:13px;color:#27384b;">${escapeHtml(ev.noteText || "暂无备注")}</div>`;
        }

        $("calDetailBody").innerHTML = `
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <span class="tag-pill ${isDdl ? "tag-cream" : "tag-blue"}">${isDdl ? "▲ DDL" : "● 日程"}</span>
          </div>
          <h3 style="margin:0 0 10px;font-size:17px;color:#1b2c40;">${escapeHtml(ev.title)}</h3>
          <div class="kv-list" style="margin:0 0 12px;">
            <span class="kv-k">日期</span><span style="font-family:var(--font-mono);">${escapeHtml(ev.date)}</span>
            <span class="kv-k">时间</span><span style="font-family:var(--font-mono);">${escapeHtml(formatEventTime(ev))}</span>
            <span class="kv-k">备注类型</span><span>${escapeHtml(CAL_NOTE_TYPES[ev.noteType] || "普通文本")}</span>
          </div>
          <div style="font-size:12px;font-weight:700;color:#4f647c;margin-bottom:4px;">备注内容</div>
          ${noteHtml}
        `;

        // Toggle DDL items cannot be deleted/edited as full DDL management system, only allow editing schedules cleanly
        $("calDetailEditBtn").style.display = isDdl ? "none" : "inline-flex";
        $("calDetailDeleteBtn").style.display = isDdl ? "none" : "inline-flex";

        $("calDetailBody").querySelectorAll("[data-detail-todo-id]").forEach(cb => {
          cb.addEventListener("change", () => {
            const todo = (ev.todos || []).find(x => x.id === cb.dataset.detailTodoId);
            if (!todo) return;
            const prev = todo.done;
            todo.done = cb.checked;
            const res = saveCalendarEvents(state.calEvents);
            if (!res.ok) {
              todo.done = prev;
              cb.checked = prev;
              showToast(res.error);
              return;
            }
            openCalDetail(ev.id);
            renderCalendar();
          });
        });

        $("calDetailModal").classList.add("open");
      }

      function closeCalDetail() {
        state.calActiveDetailId = null;
        $("calDetailModal").classList.remove("open");
      }

      function renderCalTodoBuilder() {
        const el = $("calTodoBuilderList");
        if (!state.calDraftTodos.length) {
          el.innerHTML = `<div style="font-size:12px;color:#6c7f94;">还没有待办项，可在上方输入后添加。</div>`;
          return;
        }
        el.innerHTML = state.calDraftTodos.map((t, i) => `
          <div class="todo-item-row ${t.done ? "done" : ""}">
            <input type="checkbox" data-draft-toggle="${i}" ${t.done ? "checked" : ""} />
            <span class="todo-text" style="flex:1;">${escapeHtml(t.text)}</span>
            <button type="button" class="mini-ctrl" data-draft-del="${i}" title="移除">×</button>
          </div>
        `).join("");
        el.querySelectorAll("[data-draft-toggle]").forEach(cb => {
          cb.addEventListener("change", () => {
            state.calDraftTodos[Number(cb.dataset.draftToggle)].done = cb.checked;
            renderCalTodoBuilder();
          });
        });
        el.querySelectorAll("[data-draft-del]").forEach(btn => {
          btn.addEventListener("click", () => {
            state.calDraftTodos.splice(Number(btn.dataset.draftDel), 1);
            renderCalTodoBuilder();
          });
        });
      }

      function syncCalFormNoteUI() {
        const t = $("calFieldNoteType").value;
        $("calNoteTextWrap").style.display = t === "todo" ? "none" : "flex";
        $("calNoteTodoWrap").style.display = t === "todo" ? "flex" : "none";
        $("calNoteTextLabel").textContent = t === "address" ? "地址内容" : "备注内容";
        $("calFieldNoteText").placeholder = t === "address" ? "填写地址（仅作文字记录，不接入地图或导航）" : "填写说明、补充信息...";
      }

      function syncCalFormTimeUI() {
        const allDay = $("calFieldAllDay").checked;
        $("calTimeRow").style.display = allDay ? "none" : "grid";
      }

      function openCalForm(editId = null, defaultDate = null) {
        state.calEditingId = editId;
        state.calIsSaving = false;
        $("calFormError").classList.remove("show");
        $("calFormSaveBtn").disabled = false;
        $("calFormSaveBtn").textContent = "保存日程";


        if (editId) {
          const ev = state.calEvents.find(x => x.id === editId);
          if (!ev) return;
          $("calFormHead").textContent = "编辑日程";
          $("calFieldTitle").value = ev.title || "";
          $("calFieldDate").value = ev.date || state.calSelected;
          $("calFieldAllDay").checked = Boolean(ev.allDay);
          $("calFieldStart").value = ev.startTime || "09:00";
          $("calFieldEnd").value = ev.endTime || "10:00";
          $("calFieldNoteType").value = ev.noteType || "text";
          $("calFieldNoteText").value = ev.noteText || "";
          state.calDraftTodos = (ev.todos || []).map(t => ({ ...t }));
        } else {
          $("calFormHead").textContent = "添加日程";
          $("calFieldTitle").value = "";
          $("calFieldDate").value = defaultDate || state.calSelected;
          $("calFieldAllDay").checked = false;
          $("calFieldStart").value = "09:00";
          $("calFieldEnd").value = "10:00";
          $("calFieldNoteType").value = "text";
          $("calFieldNoteText").value = "";
          state.calDraftTodos = [];
        }
        $("calTodoAddInput").value = "";
        syncCalFormTimeUI();
        syncCalFormNoteUI();
        renderCalTodoBuilder();
        $("calFormModal").classList.add("open");
        setTimeout(() => $("calFieldTitle").focus(), 40);
      }

      function closeCalForm() {
        state.calEditingId = null;
        state.calIsSaving = false;
        $("calFormModal").classList.remove("open");
      }

      function submitCalForm() {
        if (state.calIsSaving) return;
        const errEl = $("calFormError");
        errEl.classList.remove("show");

        const title = $("calFieldTitle").value.trim();
        const date = $("calFieldDate").value.trim();
        const category = "default";
        const allDay = $("calFieldAllDay").checked;
        const startTime = allDay ? "" : $("calFieldStart").value.trim();
        const endTime = allDay ? "" : $("calFieldEnd").value.trim();
        const noteType = $("calFieldNoteType").value;
        const noteText = noteType === "todo" ? "" : $("calFieldNoteText").value.trim();
        const todos = noteType === "todo" ? state.calDraftTodos.map(t => ({ ...t })) : [];

        if (!title) {
          errEl.textContent = "请填写日程标题。";
          errEl.classList.add("show");
          return;
        }
        if (!date) {
          errEl.textContent = "请选择日期。";
          errEl.classList.add("show");
          return;
        }
        if (!allDay && startTime && endTime && endTime < startTime) {
          errEl.textContent = "结束时间不得早于开始时间。";
          errEl.classList.add("show");
          return;
        }

        state.calIsSaving = true;
        $("calFormSaveBtn").disabled = true;
        $("calFormSaveBtn").textContent = "保存中…";

        const nextEvents = state.calEvents.slice();
        let savedId = state.calEditingId;
        if (savedId) {
          const idx = nextEvents.findIndex(x => x.id === savedId);
          if (idx === -1) {
            state.calIsSaving = false;
            $("calFormSaveBtn").disabled = false;
            $("calFormSaveBtn").textContent = "保存日程";
            errEl.textContent = "原记录不存在，可能已被删除。";
            errEl.classList.add("show");
            return;
          }
          nextEvents[idx] = { ...nextEvents[idx], title, date, category, allDay, startTime, endTime, noteType, noteText, todos };
        } else {
          savedId = `evt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
          nextEvents.push({ id: savedId, kind: "schedule", title, date, category, allDay, startTime, endTime, noteType, noteText, todos });
        }

        const res = saveCalendarEvents(nextEvents);
        state.calIsSaving = false;
        $("calFormSaveBtn").disabled = false;
        $("calFormSaveBtn").textContent = "保存日程";

        if (!res.ok) {
          errEl.textContent = res.error;
          errEl.classList.add("show");
          return;
        }

        state.calEvents = nextEvents;
        const parts = date.split("-").map(Number);
        state.calYear = parts[0];
        state.calMonth = parts[1] - 1;
        state.calSelected = date;

        // Ensure newly saved event is visible under current category filter
        if (state.calSelectedCategories.length && !state.calSelectedCategories.includes(category)) {
          state.calSelectedCategories.push(category);
        }

        const wasEdit = Boolean(state.calEditingId);
        closeCalForm();
        closeCalDetail();
        renderCalendar();
        showToast(wasEdit ? "已更新日程" : "已保存日程");
      }

      function openCalDeleteConfirm(evId) {
        const ev = state.calEvents.find(x => x.id === evId);
        if (!ev) return;
        state.calDeletingId = evId;
        $("calDelMessage").textContent = `确定要删除「${ev.title}」（${ev.date}）吗？删除后无法恢复。`;
        $("calDeleteModal").classList.add("open");
      }

      function confirmCalDelete() {
        if (!state.calDeletingId) return;
        const nextEvents = state.calEvents.filter(x => x.id !== state.calDeletingId);
        const res = saveCalendarEvents(nextEvents);
        if (!res.ok) {
          showToast(res.error);
          return;
        }
        state.calEvents = nextEvents;
        const wasActive = state.calActiveDetailId === state.calDeletingId;
        state.calDeletingId = null;
        $("calDeleteModal").classList.remove("open");
        if (wasActive) closeCalDetail();
        renderCalendar();
        showToast("已删除日程");
      }

            function openReader(list, idx, returnView, sectionLabel) {
        state.readerList = list;
        state.readerIdx = idx;
        state.readerReturnView = returnView || state.view || "home";
        state.readerSectionLabel = sectionLabel || (returnView === "archive" ? "仓库详情" : "随笔正文");
        renderReader();
        navigate("reader", true);
        const item = state.readerList[state.readerIdx];
        if (item) {
          const baseLabel = VIEW_LABELS[state.readerReturnView] || "首页";
          $("breadcrumb").textContent = `Jinxia9 / ${baseLabel} / ${item.title}`;
        }
      }

      function renderReader() {
        const item = state.readerList[state.readerIdx];
        if (!item) return;
        $("readerKindLabel").textContent = `${state.readerSectionLabel} (${state.readerIdx + 1}/${state.readerList.length})`;
        const paragraphs = item.body.split("\n").filter(Boolean).map(p => `<p>${escapeHtml(p)}</p>`).join("");
        $("readerBody").innerHTML = `
          ${item.cover ? `<img class="reader-cover" src="${item.cover}" alt="${escapeHtml(item.title)}" />` : ""}
          <div class="reader-meta">
            ${item.meta ? `<span class="tag-pill tag-blue">${escapeHtml(item.meta)}</span>` : ""}
          </div>
          <h2 class="reader-title">${escapeHtml(item.title)}</h2>
          <div class="reader-article">${paragraphs}</div>
        `;
        const showNav = state.readerList.length > 1;
        $("readerPrevBtn").style.visibility = showNav ? "visible" : "hidden";
        $("readerNextBtn").style.visibility = showNav ? "visible" : "hidden";
        const baseLabel = VIEW_LABELS[state.readerReturnView] || "首页";
        $("breadcrumb").textContent = `Jinxia9 / ${baseLabel} / ${item.title}`;
      }

      function openModal(list, idx) {
        state.modalList = list;
        state.modalIdx = idx;
        renderModalContent();
        $("detailModal").classList.add("open");
      }

      function renderModalContent() {
        const item = state.modalList[state.modalIdx];
        if (!item) return;
        $("modalHeaderTitle").textContent = `${item.title} (${state.modalIdx + 1}/${state.modalList.length})`;
        const paragraphs = item.body.split("\n").filter(Boolean).map(p => `<p style="margin:0 0 10px;">${p}</p>`).join("");
        $("modalBody").innerHTML = `
          ${item.cover ? `<img class="modal-cover" src="${item.cover}" alt="${item.title}" />` : ""}
          <div style="font-family:var(--font-mono);font-size:11.5px;color:#5b6878;margin-bottom:8px;">${item.meta || ""}</div>
          <div>${paragraphs}</div>
        `;
        const showNav = state.modalList.length > 1;
        $("modalPrevBtn").style.visibility = showNav ? "visible" : "hidden";
        $("modalNextBtn").style.visibility = showNav ? "visible" : "hidden";
      }

      function closeModal() {
        $("detailModal").classList.remove("open");
      }

      /* Playlist & gentle Web Audio synth */
      function renderPlaylist() {
        $("playlistDrawer").innerHTML = TRACKS.map((t, i) => `
          <button type="button" class="track-row ${i === state.trackIdx ? "active" : ""}" data-track-idx="${i}">
            <span>${i === state.trackIdx && state.isPlaying ? "♪ " : ""}${t.title}</span>
            <span>${t.dur}</span>
          </button>
        `).join("");
        document.querySelectorAll("[data-track-idx]").forEach(btn => {
          btn.addEventListener("click", () => {
            state.trackIdx = Number(btn.dataset.trackIdx);
            if ($("playlistDrawer") && $("playBtn")) updatePlayerUI();
            if (state.isPlaying) {
              stopSynth();
              startSynth();
            } else {
              togglePlay();
            }
          });
        });
      }

      function updatePlayerUI() {
        const t = TRACKS[state.trackIdx];
        $("trackTitle").textContent = t.title;
        $("trackStatus").textContent = `${state.isPlaying ? "PLAYING" : "PAUSED"} · ${t.dur}`;
        $("playBtn").textContent = state.isPlaying ? "❚❚ 暂停" : "▶ 播放";
        $("cdDisc").classList.toggle("playing", state.isPlaying);
        $("eqBars").classList.toggle("playing", state.isPlaying);
        renderPlaylist();
      }

      function playChordStep(step) {
        try {
          if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          if (audioCtx.state === "suspended") audioCtx.resume();
          const freqs = TRACKS[state.trackIdx].notes;
          const f = freqs[step % freqs.length];
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, audioCtx.currentTime);
          gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.055, audioCtx.currentTime + 0.08);
          gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.15);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start();
          osc.stop(audioCtx.currentTime + 1.2);
        } catch (e) {}
      }

      function startSynth() {
        let step = 0;
        clearInterval(synthTimer);
        playChordStep(step++);
        synthTimer = setInterval(() => playChordStep(step++), 900);
      }
      function stopSynth() {
        clearInterval(synthTimer);
        synthTimer = null;
      }
      function togglePlay() {
        state.isPlaying = !state.isPlaying;
        if (state.isPlaying) startSynth();
        else stopSynth();
        if ($("playlistDrawer") && $("playBtn")) updatePlayerUI();
      }

      /* Search */
      function openSearch() {
        $("searchModal").classList.add("open");
        $("searchInput").value = "";
        renderSearchResults("");
        setTimeout(() => $("searchInput").focus(), 40);
      }
      function renderSearchResults(q) {
        const kw = q.trim().toLowerCase();
        const pool = [
          ...ESSAYS.map(e => ({ kind: "随笔", title: e.title, desc: e.excerpt, meta: `${e.tag} · ${e.date}`, body: e.body, cover: "" })),
          ...ITEMS.map(it => ({ kind: "仓库", title: it.title, desc: it.desc, meta: it.badge, body: it.body, cover: it.cover || "" }))
        ];
        const hits = kw
          ? pool.filter(x => (x.title + " " + x.desc + " " + x.body).toLowerCase().includes(kw))
          : pool;
        $("searchResults").innerHTML = hits.length
          ? hits.map((h, i) => `
              <button type="button" class="update-item" data-search-hit="${i}">
                <span class="update-meta"><span class="tag-pill tag-blue">${h.kind}</span><span>${h.meta}</span></span>
                <span class="update-title"><span>${h.title}</span><span>↗</span></span>
              </button>
            `).join("")
          : `<div style="padding:12px;color:#617080;font-size:13px;">没有找到匹配的内容。</div>`;
        document.querySelectorAll("[data-search-hit]").forEach(btn => {
          btn.addEventListener("click", () => {
            $("searchModal").classList.remove("open");
            openReader(hits, Number(btn.dataset.searchHit), hits[Number(btn.dataset.searchHit)].kind === "仓库" ? "archive" : "essays", "站内搜索");
          });
        });
      }

      function syncRestoreBar() {
        $("restoreMenuBtn").classList.toggle("visible", $("menuWin").classList.contains("hidden"));
        $("restoreSoundBtn").classList.toggle("visible", $("soundWin").classList.contains("hidden"));
      }

      /* Wire events */
      document.querySelectorAll("[data-nav]").forEach(btn => {
        btn.addEventListener("click", () => navigate(btn.dataset.nav));
      });
      $("brandHomeBtn").addEventListener("click", () => navigate("home"));
      $("backTopBtn").addEventListener("click", () => navigate("home"));
      $("backBtn").addEventListener("click", () => {
        if (state.history.length > 1) {
          state.history.pop();
          navigate(state.history[state.history.length - 1], false);
        } else {
          navigate("home", false);
        }
      });

      $("copyLinkBtn").addEventListener("click", () => safeCopy(window.location.href));
      $("searchBtn").addEventListener("click", openSearch);
      $("dockSearchBtn").addEventListener("click", openSearch);
      $("searchCloseBtn").addEventListener("click", () => $("searchModal").classList.remove("open"));
      $("searchInput").addEventListener("input", (e) => renderSearchResults(e.target.value));
      $("searchModal").addEventListener("click", (e) => {
        if (e.target === $("searchModal")) $("searchModal").classList.remove("open");
      });

      $("motionToggleBtn").addEventListener("click", () => {
        state.motionOn = !state.motionOn;
        document.body.classList.toggle("reduce-motion", !state.motionOn);
        $("motionToggleBtn").textContent = state.motionOn ? "动效 开" : "动效 关";
        $("osMotionLabel").textContent = state.motionOn ? "Aqua" : "Static";
        showToast(state.motionOn ? "已开启动效" : "已关闭动效");
      });
      $("osMotionLabel").addEventListener("click", () => $("motionToggleBtn").click());



      /* Mini windows collapse / close / restore */
      document.querySelectorAll("[data-collapse]").forEach(btn => {
        btn.addEventListener("click", () => {
          $(btn.dataset.collapse).classList.toggle("collapsed");
        });
      });
      document.querySelectorAll("[data-close]").forEach(btn => {
        btn.addEventListener("click", () => {
          $(btn.dataset.close).classList.add("hidden");
          syncRestoreBar();
        });
      });
      $("restoreMenuBtn").addEventListener("click", () => {
        $("menuWin").classList.remove("hidden", "collapsed");
        syncRestoreBar();
      });
      $("restoreSoundBtn").addEventListener("click", () => {
        $("soundWin").classList.remove("hidden", "collapsed");
        syncRestoreBar();
      });
      $("tlCloseBtn").addEventListener("click", () => {
        $("menuWin").classList.remove("hidden", "collapsed");
        $("soundWin").classList.remove("hidden", "collapsed");
        syncRestoreBar();
        showToast("已重置小窗口布局");
      });
      $("tlMinBtn").addEventListener("click", () => {
        $("menuWin").classList.add("collapsed");
        $("soundWin").classList.add("collapsed");
      });
      $("tlExpandBtn").addEventListener("click", () => {
        $("menuWin").classList.remove("hidden", "collapsed");
        $("soundWin").classList.remove("hidden", "collapsed");
        syncRestoreBar();
      });

      /* Native Audio BGM Player (無人の島 - TRUE) — with buffering & error feedback */
      (function () {
        const audio = $("bgmAudio");
        const playBtn = $("bgmPlayBtn");
        const loopBtn = $("bgmLoopBtn");
        const seek = $("bgmSeek");
        const timeEl = $("bgmTime");
        const disc = $("bgmDisc");
        const eq = $("bgmEq");
        if (!audio || !playBtn) return;

        audio.preload = "auto";
        let isBuffering = false;
        let lastErr = "";

        function fmt(sec) {
          if (!isFinite(sec) || sec < 0) return "00:00";
          const m = Math.floor(sec / 60);
          const ss = Math.floor(sec % 60);
          return String(m).padStart(2, "0") + ":" + String(ss).padStart(2, "0");
        }
        function errReason() {
          const e = audio.error;
          if (!e) return "播放失败，请稍后重试";
          if (e.code === 1) return "加载被中止";
          if (e.code === 2) return "网络错误，加载中断";
          if (e.code === 3) return "音频解码失败";
          if (e.code === 4) return "找不到音频文件或格式不支持";
          return "播放失败，请稍后重试";
        }
        function syncUI() {
          const playing = !audio.paused && !audio.ended;
          playBtn.textContent = isBuffering ? "缓冲中…" : (playing ? "❚❚ 暂停" : "▶ 播放");
          disc.classList.toggle("playing", playing && !isBuffering);
          eq.classList.toggle("playing", playing && !isBuffering);
          if (lastErr) {
            timeEl.textContent = lastErr;
            return;
          }
          if (isBuffering) {
            timeEl.textContent = "缓冲中，请稍候…";
            return;
          }
          const total = isFinite(audio.duration) ? fmt(audio.duration) : "--:--";
          timeEl.textContent = playing
            ? `${fmt(audio.currentTime)} / ${total}`
            : `TRUE · ${fmt(audio.currentTime)}`;
        }
        playBtn.addEventListener("click", () => {
          lastErr = "";
          if (audio.paused) {
            if (audio.error) audio.load();
            isBuffering = true;
            syncUI();
            audio.play()
              .then(() => {
                isBuffering = false;
                syncUI();
              })
              .catch((err) => {
                isBuffering = false;
                const msg = (err && err.name === "NotAllowedError")
                  ? "浏览器拦截播放，请再点一次"
                  : errReason();
                lastErr = msg;
                syncUI();
                showToast(msg);
              });
          } else {
            audio.pause();
            isBuffering = false;
            syncUI();
          }
        });
        loopBtn.addEventListener("click", () => {
          audio.loop = !audio.loop;
          loopBtn.textContent = audio.loop ? "循环 开" : "循环 关";
        });
        audio.addEventListener("waiting", () => {
          if (!audio.paused) { isBuffering = true; syncUI(); }
        });
        audio.addEventListener("canplay", () => {
          isBuffering = false;
          syncUI();
        });
        audio.addEventListener("playing", () => {
          isBuffering = false;
          lastErr = "";
          syncUI();
        });
        audio.addEventListener("timeupdate", () => {
          if (isFinite(audio.duration) && audio.duration > 0) {
            seek.value = String(Math.round((audio.currentTime / audio.duration) * 100));
          }
          isBuffering = false;
          syncUI();
        });
        audio.addEventListener("error", () => {
          isBuffering = false;
          lastErr = errReason();
          syncUI();
          showToast(lastErr);
        });
        audio.addEventListener("play", syncUI);
        audio.addEventListener("pause", () => { isBuffering = false; syncUI(); });
        audio.addEventListener("ended", () => { isBuffering = false; syncUI(); });
        seek.addEventListener("input", () => {
          if (isFinite(audio.duration) && audio.duration > 0) {
            audio.currentTime = (Number(seek.value) / 100) * audio.duration;
          }
        });
        syncUI();
      })();

      /* Wire events */
      document.querySelectorAll("[data-nav]").forEach(btn => {
        btn.addEventListener("click", () => navigate(btn.dataset.nav));
      });
      $("brandHomeBtn").addEventListener("click", () => navigate("home"));
      $("backTopBtn").addEventListener("click", () => navigate("home"));
      $("backBtn").addEventListener("click", () => {
        if (state.history.length > 1) {
          state.history.pop();
          navigate(state.history[state.history.length - 1], false);
        } else {
          navigate("home", false);
        }
      });

      $("copyLinkBtn").addEventListener("click", () => safeCopy(window.location.href));
      $("searchBtn").addEventListener("click", openSearch);
      $("dockSearchBtn").addEventListener("click", openSearch);
      $("searchCloseBtn").addEventListener("click", () => $("searchModal").classList.remove("open"));
      $("searchInput").addEventListener("input", (e) => renderSearchResults(e.target.value));
      $("searchModal").addEventListener("click", (e) => {
        if (e.target === $("searchModal")) $("searchModal").classList.remove("open");
      });

      $("motionToggleBtn").addEventListener("click", () => {
        state.motionOn = !state.motionOn;
        document.body.classList.toggle("reduce-motion", !state.motionOn);
        $("motionToggleBtn").textContent = state.motionOn ? "动效 开" : "动效 关";
        $("osMotionLabel").textContent = state.motionOn ? "Aqua" : "Static";
        showToast(state.motionOn ? "已开启动效" : "已关闭动效");
      });
      $("osMotionLabel").addEventListener("click", () => $("motionToggleBtn").click());



      /* Mini windows collapse / close / restore */
      document.querySelectorAll("[data-collapse]").forEach(btn => {
        btn.addEventListener("click", () => {
          $(btn.dataset.collapse).classList.toggle("collapsed");
        });
      });
      document.querySelectorAll("[data-close]").forEach(btn => {
        btn.addEventListener("click", () => {
          $(btn.dataset.close).classList.add("hidden");
          syncRestoreBar();
        });
      });
      $("restoreMenuBtn").addEventListener("click", () => {
        $("menuWin").classList.remove("hidden", "collapsed");
        syncRestoreBar();
      });
      $("restoreSoundBtn").addEventListener("click", () => {
        $("soundWin").classList.remove("hidden", "collapsed");
        syncRestoreBar();
      });
      $("tlCloseBtn").addEventListener("click", () => {
        $("menuWin").classList.remove("hidden", "collapsed");
        $("soundWin").classList.remove("hidden", "collapsed");
        syncRestoreBar();
        showToast("已重置小窗口布局");
      });
      $("tlMinBtn").addEventListener("click", () => {
        $("menuWin").classList.add("collapsed");
        $("soundWin").classList.add("collapsed");
      });
      $("tlExpandBtn").addEventListener("click", () => {
        $("menuWin").classList.remove("hidden", "collapsed");
        $("soundWin").classList.remove("hidden", "collapsed");
        syncRestoreBar();
      });

      /* Native Audio BGM Player (無人の島 - TRUE) */
      (function () {
        const audio = $("bgmAudio");
        const playBtn = $("bgmPlayBtn");
        const loopBtn = $("bgmLoopBtn");
        const seek = $("bgmSeek");
        const timeEl = $("bgmTime");
        const disc = $("bgmDisc");
        const eq = $("bgmEq");
        if (!audio || !playBtn) return;

        function fmt(sec) {
          if (!isFinite(sec) || sec < 0) return "00:00";
          const m = Math.floor(sec / 60);
          const ss = Math.floor(sec % 60);
          return String(m).padStart(2, "0") + ":" + String(ss).padStart(2, "0");
        }
        function syncUI() {
          const playing = !audio.paused && !audio.ended;
          playBtn.textContent = playing ? "❚❚ 暂停" : "▶ 播放";
          disc.classList.toggle("playing", playing);
          eq.classList.toggle("playing", playing);
          const total = isFinite(audio.duration) ? fmt(audio.duration) : "--:--";
          timeEl.textContent = playing
            ? `${fmt(audio.currentTime)} / ${total}`
            : `TRUE · ${fmt(audio.currentTime)}`;
        }
        playBtn.addEventListener("click", () => {
          if (audio.paused) {
            audio.play().then(syncUI).catch(() => showToast("请再次点击以开始播放"));
          } else {
            audio.pause();
            syncUI();
          }
        });
        loopBtn.addEventListener("click", () => {
          audio.loop = !audio.loop;
          loopBtn.textContent = audio.loop ? "循环 开" : "循环 关";
        });
        audio.addEventListener("timeupdate", () => {
          if (isFinite(audio.duration) && audio.duration > 0) {
            seek.value = String(Math.round((audio.currentTime / audio.duration) * 100));
          }
          syncUI();
        });
        audio.addEventListener("play", syncUI);
        audio.addEventListener("pause", syncUI);
        audio.addEventListener("ended", syncUI);
        seek.addEventListener("input", () => {
          if (isFinite(audio.duration) && audio.duration > 0) {
            audio.currentTime = (Number(seek.value) / 100) * audio.duration;
          }
        });
        syncUI();
      })();

      /* Random page button */
      $("randomBtn").addEventListener("click", () => {
        const pool = [
          ...ESSAYS.map(e => ({ title: e.title, meta: `${e.tag} · ${e.date}`, body: e.body, cover: "" })),
          ...ITEMS.map(it => ({ title: it.title, meta: it.badge, body: it.body, cover: it.cover || "" }))
        ];
        const idx = Math.floor(Math.random() * pool.length);
        openReader(pool, idx, state.view === "reader" ? state.readerReturnView : state.view, "随机翻一页");
      });

      /* Home scrapbook cards */
      $("cardDiaryBtn").addEventListener("click", () => {
        openReader(ESSAYS.map(x => ({ title: x.title, meta: `${x.tag} · ${x.date}`, body: x.body, cover: "" })), 0, "essays", "随笔正文");
      });
      $("cardLibraryBtn").addEventListener("click", () => {
        openReader(ITEMS.filter(x => x.showcase).map(x => ({ title: x.title, meta: x.badge, body: x.body, cover: x.cover || "" })), 1, "archive", "书卡详情");
      });

      /* Archive filters */
      document.querySelectorAll("#archiveFilters .tab-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          state.archiveFilter = btn.dataset.filter;
          document.querySelectorAll("#archiveFilters .tab-pill").forEach(b => b.classList.toggle("active", b === btn));
          renderArchive();
        });
      });

      /* Calendar */
      $("calPrevBtn").addEventListener("click", () => {
        state.calMonth -= 1;
        if (state.calMonth < 0) { state.calMonth = 11; state.calYear -= 1; }
        renderCalendar();
      });
      $("calNextBtn").addEventListener("click", () => {
        state.calMonth += 1;
        if (state.calMonth > 11) { state.calMonth = 0; state.calYear += 1; }
        renderCalendar();
      });
      $("calTodayBtn").addEventListener("click", () => {
        const now = new Date();
        state.calYear = now.getFullYear();
        state.calMonth = now.getMonth();
        state.calSelected = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
        renderCalendar();
      });
      $("calAddBtn").addEventListener("click", () => openCalForm(null, state.calSelected));
      $("calDayAddBtn").addEventListener("click", () => openCalForm(null, state.calSelected));


      /* Calendar Detail Modal */
      $("calDetailCloseBtn").addEventListener("click", closeCalDetail);
      $("calDetailOkBtn").addEventListener("click", closeCalDetail);
      $("calDetailModal").addEventListener("click", (e) => {
        if (e.target === $("calDetailModal")) closeCalDetail();
      });
      $("calDetailEditBtn").addEventListener("click", () => {
        if (state.calActiveDetailId) openCalForm(state.calActiveDetailId);
      });
      $("calDetailDeleteBtn").addEventListener("click", () => {
        if (state.calActiveDetailId) openCalDeleteConfirm(state.calActiveDetailId);
      });

      /* Calendar Add/Edit Form Modal */
      $("calFormCloseBtn").addEventListener("click", closeCalForm);
      $("calFormCancelBtn").addEventListener("click", closeCalForm);
      $("calFormModal").addEventListener("click", (e) => {
        if (e.target === $("calFormModal")) closeCalForm();
      });
      $("calFieldAllDay").addEventListener("change", syncCalFormTimeUI);
      $("calFieldNoteType").addEventListener("change", syncCalFormNoteUI);
      $("calTodoAddBtn").addEventListener("click", () => {
        const txt = $("calTodoAddInput").value.trim();
        if (!txt) return;
        state.calDraftTodos.push({ id: `td_${Date.now()}_${Math.random().toString(36).slice(2,5)}`, text: txt, done: false });
        $("calTodoAddInput").value = "";
        renderCalTodoBuilder();
      });
      $("calTodoAddInput").addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); $("calTodoAddBtn").click(); }
      });
      $("calFormSaveBtn").addEventListener("click", submitCalForm);
      $("calForm").addEventListener("submit", (e) => { e.preventDefault(); submitCalForm(); });

      /* Calendar Delete Confirm Modal */
      $("calDelCloseBtn").addEventListener("click", () => { $("calDeleteModal").classList.remove("open"); state.calDeletingId = null; });
      $("calDelCancelBtn").addEventListener("click", () => { $("calDeleteModal").classList.remove("open"); state.calDeletingId = null; });
      $("calDeleteModal").addEventListener("click", (e) => {
        if (e.target === $("calDeleteModal")) { $("calDeleteModal").classList.remove("open"); state.calDeletingId = null; }
      });
      $("calDelConfirmBtn").addEventListener("click", confirmCalDelete);

            /* Inline Reader */
      $("readerBackBtn").addEventListener("click", () => navigate(state.readerReturnView || "home"));
      $("readerPrevBtn").addEventListener("click", () => {
        if (!state.readerList.length) return;
        state.readerIdx = (state.readerIdx - 1 + state.readerList.length) % state.readerList.length;
        renderReader();
      });
      $("readerNextBtn").addEventListener("click", () => {
        if (!state.readerList.length) return;
        state.readerIdx = (state.readerIdx + 1) % state.readerList.length;
        renderReader();
      });

      /* Detail modal */
      $("modalCloseBtn").addEventListener("click", closeModal);
      $("modalOkBtn").addEventListener("click", closeModal);
      $("detailModal").addEventListener("click", (e) => {
        if (e.target === $("detailModal")) closeModal();
      });
      $("modalPrevBtn").addEventListener("click", () => {
        if (!state.modalList.length) return;
        state.modalIdx = (state.modalIdx - 1 + state.modalList.length) % state.modalList.length;
        renderModalContent();
      });
      $("modalNextBtn").addEventListener("click", () => {
        if (!state.modalList.length) return;
        state.modalIdx = (state.modalIdx + 1) % state.modalList.length;
        renderModalContent();
      });

      /* Keyboard shortcuts */
      document.addEventListener("keydown", (e) => {
        const inInput = ["INPUT", "TEXTAREA"].includes((document.activeElement || {}).tagName);
        if (e.key === "/" && !inInput) {
          e.preventDefault();
          openSearch();
        } else if (e.key === "Escape") {
          closeModal();
          $("searchModal").classList.remove("open");
        } else if ($("detailModal").classList.contains("open")) {
          if (e.key === "ArrowLeft") $("modalPrevBtn").click();
          if (e.key === "ArrowRight") $("modalNextBtn").click();
        } else if (state.view === "reader" && !inInput) {
          if (e.key === "ArrowLeft") $("readerPrevBtn").click();
          if (e.key === "ArrowRight") $("readerNextBtn").click();
        }
      });

      /* Init */
      $("cntArchive").textContent = String(ITEMS.length);
      $("cntEssays").textContent = String(ESSAYS.length);
      renderUpdates();
      renderShowcase();
      renderArchive();
      loadCalendarEvents();
      renderCalendar();
      if ($("playlistDrawer") && $("playBtn")) updatePlayerUI();
      updateClock();
      setInterval(updateClock, 1000);
    })();
