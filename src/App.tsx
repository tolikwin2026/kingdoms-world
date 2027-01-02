import { useState, useEffect, useRef, useId } from 'react';
import { createPortal } from 'react-dom';
import WorldMap from './components/WorldMap';
import castleVideo from './assets/castle.mp4';
import raceBg from './assets/race-bg.jpg';
import humanImg from './assets/human.png';
import dwarfImg from './assets/dwarf.png';
import barbarianImg from './assets/barbarian.png';
import orcImg from './assets/orc.png';
import townhallImg from './assets/townhall.png';
import cityBgHuman from './assets/bg-human.png';
import tileFloorImg from './assets/tile-floor.png';
import panelMainGrayImg from './assets/panel-main-gray.png';
import panelTopImg from './assets/panel_top_6.png';
import panelBottomImg from './assets/panel_bottom.png';
import unitServantsImg from './assets/unit-servants.png';
import unitWarriorImg from './assets/unit-warrior.png';
import unitCavalryImg from './assets/unit-cavalry.png';
import unitSkyImg from './assets/unit-sky.png';
import unitArcherImg from './assets/unit-archer.png';
import unitMonkImg from './assets/unit-monk.png';
import unitScoutImg from './assets/unit-scout.png';
import unitSeerImg from './assets/unit-seer.png';
import unitReflectorImg from './assets/unit-reflector.png';
import unitWatchmanImg from './assets/unit-watchman.png';
import unitResearcherImg from './assets/unit-researcher.png';
import unitBuilderImg from './assets/unit-builder.png';
import iconResearchDuration from './assets/icon-research-duration.png';
import iconResearchChest from './assets/icon-research-chest.png';
import frameClockImg from './assets/frame-clock.png';
import frameAdminImg from './assets/frame-admin.png';


// === СТЕНЫ ===
import wallH from './assets/wall-h.png';
import wallV from './assets/wall-v.png';
import wallDL from './assets/wall-dl.png';
import wallDR from './assets/wall-dr.png';
import wallCorner1 from './assets/wall-corner-1.png';
import wallCorner2 from './assets/wall-corner-2.png';
import wallCorner3 from './assets/wall-corner-3.png';
import wallCorner4 from './assets/wall-corner-4.png';
import wallGateClosed from './assets/wall-gate-closed.png';
import wallGateOpen from './assets/wall-gate-open.png';

// === ИКОНКИ ЗДАНИЙ ===
import iconSawmill from './assets/icon-sawmill.png';
import iconQuarry from './assets/icon-quarry.png';
import iconGoldmine from './assets/icon-goldmine.png';
import iconWarehouse from './assets/icon-warehouse.png';
import iconFarm from './assets/icon-farm.png';
import iconAlchemist from './assets/icon-alchemist.png';
import iconSteelmine from './assets/icon-steelmine.png';
import iconMarket from './assets/icon-market.png';
import iconTower from './assets/icon-tower.png';
import iconSpy from './assets/icon-spy.png';

// === МУНИЦИПАЛЬНЫЕ ===
import iconHouse from './assets/icon-house.png';
import iconDiplomacy from './assets/icon-diplomacy.png';
import iconTemple from './assets/icon-temple.png';
import iconClan from './assets/icon-clan.png';
import iconVault from './assets/icon-vault.png';
import iconTavern from './assets/icon-tavern.png';
import iconDungeon from './assets/icon-dungeon.png';

// === СПЕЦИАЛЬНЫЕ ===
import iconServants from './assets/icon-servants.png';
import iconSwordAcademy from './assets/icon-sword-academy.png';
import iconCavalryBarracks from './assets/icon-cavalry-barracks.png';
import iconSkyAcademy from './assets/icon-sky-academy.png';
import iconMonastery from './assets/icon-monastery.png';
import iconConstructionAcademy from './assets/icon-construction-academy.png';
import iconMerchantSchool from './assets/icon-merchant-school.png';
import iconScoutHouse from './assets/icon-scout-house.png';
import iconWatchYard from './assets/icon-watch-yard.png';
import iconDiscoveryAcademy from './assets/icon-discovery-academy.png';
import iconArcherBarracks from './assets/icon-archer-barracks.png';
import iconVisionSanctuary from './assets/icon-vision-sanctuary.png';
import iconReflectionChamber from './assets/icon-reflection-chamber.png';
import iconFortification from './assets/icon-fortification.png';
import iconMagicBastion from './assets/icon-magic-bastion.png';

// === РЕСУРСЫ ===
import iconGold from './assets/icon-gold.png';
import iconWood from './assets/icon-wood.png';
import iconStone from './assets/icon-stone.png';
import iconFood from './assets/icon-food.png';
import iconSteel from './assets/icon-steel.png';
import iconPopulation from './assets/icon-population.png';
import iconCrystal from './assets/icon-crystal.png';

// === ИКОНКИ ПОДСКАЗКИ ЮНИТОВ ===
import icoAttack from './assets/stat-attack.png';
import swordRightImg from './assets/sword-right.png';
import swordLeftImg from './assets/sword-left.png';
import icoDefense from './assets/stat-defense.png';
import icoHealth from './assets/stat-health.png';
import icoServants from './assets/ico-servants.png';
import icoWarrior from './assets/ico-warrior.png';
import icoCavalry from './assets/ico-cavalry.png';
import icoSky from './assets/ico-sky.png';
import icoArcher from './assets/ico-archer.png';
import icoMonk from './assets/ico-monk.png';
import icoMerchant from './assets/ico-merchant.png';
// === ДЕЙСТВИЯ ЗДАНИЯ ===
import iconUpgrade from './assets/icon-upgrade.png';
import iconEnter from './assets/icon-enter.png';
import iconDemolish from './assets/icon-demolish.png';
import iconClose from './assets/icon-close.png';

// === КНОПКИ НИЖНЕЙ ПАНЕЛИ ===
import iconBtnExit from './assets/icon-btn-exit.png';
import iconBtnMap from './assets/icon-btn-map.png';
import iconBtnCity from './assets/icon-btn-city.png';
import iconBtnShop from './assets/icon-btn-shop.png';
import iconBtnMissions from './assets/icon-btn-missions.png';
import iconBtnAdmin from './assets/icon-btn-admin.png';
import frameFullscreenImg from './assets/frame-fullscreen.png';
import iconFullscreenImg from './assets/icon-fullscreen.png';

// Reuse the existing alchemist artwork until a separate premium icon is supplied.
import iconAlchemistPremium from './assets/icon-alchemist-premium.png';

const API_URL = 'https://kingdoms-world-server.onrender.com';

type BuildingKey =
  | 'townhall' | 'sawmill' | 'quarry' | 'farm' | 'goldmine' | 'barracks' | 'warehouse' | 'alchemist' | 'steelmine' | 'market' | 'tower' | 'spy'
  | 'house' | 'diplomacy' | 'temple' | 'clan' | 'vault' | 'tavern' | 'dungeon'
  | 'servants' | 'sword_academy' | 'cavalry_barracks' | 'sky_academy' | 'archer_barracks' | 'monastery'
  | 'construction_academy' | 'merchant_school' | 'scout_house' | 'watch_yard' | 'discovery_academy'
  | 'vision_sanctuary' | 'reflection_chamber' | 'fortification' | 'magic_bastion';

type UnitKey = 'warrior' | 'archer' | 'cavalry' | 'servants' | 'sky' | 'monk' | 'merchant' | 'scout' | 'watchman' | 'researcher' | 'builder' | 'seer' | 'reflector';
type RaceKey = 'human' | 'dwarf' | 'barbarian' | 'orc';
type NavTab = 'city' | 'map' | 'army' | 'ratings' | 'messages' | 'missions' | 'shop' | 'science' | 'settings' | 'fullscreen';
type GateState = 'open' | 'closing' | 'closed' | 'opening';

type Player = { id: number; username: string; email?: string; role: string; race?: string | null; crystals: number };
type City = { id: number; name: string; level: number; gold: number; wood: number; stone: number; food: number; science: number; steel?: number; population: number; max_population: number; storage_limit: number; x: number; y: number };
type Building = { id: number; city_id: number; type: BuildingKey; level: number; grid_x: number | null; grid_y: number | null; trained_count?: number; scientists?: number; resurrect_ends_at?: string | null; resurrect_units?: any; workers?: number };
type Army = { id: number; city_id: number; unit_type: UnitKey; count: number; shelter_count?: number; fallen_count?: number };
type LogEntry = { id: number; message: string; created_at: string };
type TrainingRow = {
  id: number;
  city_id: number;
  unit_type: UnitKey;
  count: number;
  started_at: string;
  ends_at: string;
  builders: number;
  needed: number;
  building_id?: number | null;
};
type MapCell = { id: number; x: number; y: number; type: string; owner_city_id: number | null; name: string | null };

type State = {
  player: Player;
  city: City;
  buildings: Building[];
  army: Army[];
  log: LogEntry[];
  map: MapCell[];
  training?: TrainingRow[];
};

type AdminPlayer = { id: number; username: string; email?: string; role: string; race?: string | null; crystals: number; created_at?: string };
type WorldInfo = { id: number; name: string; description: string; is_active: boolean };

const RACES: Record<RaceKey, { name: string; image: string; bonus1: string; bonus2: string; desc: string }> = {
  human:     { name: 'Люди',     image: humanImg,     bonus1: 'Золото +20%',  bonus2: '', desc: 'Торговцы и строители' },
  dwarf:     { name: 'Гномы',    image: dwarfImg,     bonus1: 'Дерево +20%',  bonus2: '', desc: 'Кузнецы и шахтёры' },
  barbarian: { name: 'Варвары',  image: barbarianImg, bonus1: 'Камень +20%',  bonus2: '', desc: 'Воины и охотники' },
  orc:       { name: 'Орки',     image: orcImg,       bonus1: 'Сталь +20%',   bonus2: '', desc: 'Лесные и быстрые' },
};

type BuildingInfo = {
  name: string;
  desc: string;
  hover: string;
  cost: Record<string, number>;
  buildTime: number;
  builders: number;
  limit?: string;
  maxPerCity?: number;
  onlySettlement?: boolean;
  onlyCity?: boolean;
};

const BUILDING_NAMES: Record<BuildingKey, BuildingInfo> = {
  townhall:  { name: 'Ратуша', desc: 'Увеличивает лимит построек и населения', hover: 'Увеличивает лимит построек и населения', cost: { wood: 100, stone: 80, gold: 50 }, buildTime: 0, builders: 0 },
  sawmill:   { name: 'Лесопилка', desc: '+30 дерева/час (+30 за уровень)', hover: 'Добавляет дерево: +15/час', cost: { gold: 500 }, buildTime: 80, builders: 50 },
  quarry:    { name: 'Карьер', desc: '+15 камня/час (+3 за уровень, с учётом рабочих)', hover: 'Добывает камень с учётом рабочих', cost: { wood: 600 }, buildTime: 80, builders: 50 },
  farm:      { name: 'Ферма', desc: '+15 еды/час (+15 за уровень)', hover: 'Добавляет еду: +14/час', cost: { wood: 2000, stone: 1000 }, buildTime: 3600, builders: 50, limit: 'Строится только в посёлке', onlySettlement: true },
  goldmine:  { name: 'Золотая шахта', desc: '+45 золота/час (+9 за уровень, с учётом рабочих)', hover: 'Добывает золото с учётом рабочих', cost: { wood: 300, stone: 50 }, buildTime: 100, builders: 25 },
  steelmine: { name: 'Стальная шахта', desc: '+5 стали/час (+5 за уровень)', hover: 'Добывает сталь: +6/час', cost: { gold: 150, wood: 1500, stone: 1500 }, buildTime: 3600, builders: 85, limit: 'Строится только в посёлке', onlySettlement: true },
  barracks:  { name: 'Казарма', desc: 'Позволяет нанимать войска', hover: 'Позволяет нанимать войска', cost: { wood: 120, stone: 100, gold: 80 }, buildTime: 21600, builders: 200 },
  warehouse: { name: 'Склад', desc: 'Лимит хранения всех ресурсов: +100% на 1 ур., +50% за уровень', hover: 'Увеличивает количество хранимых ресурсов на 10000 (+10000 за ур.)', cost: { gold: 1000, wood: 2000, stone: 1000, steel: 100 }, buildTime: 90, builders: 50 },
  alchemist: { name: 'Лаборатория алхимика', desc: '+5 науки/час за 15 учёных', hover: 'Позволяет Вашим ученым изучать науки: +5/час за 15 учёных', cost: { wood: 100, stone: 300 }, buildTime: 80, builders: 75 },
  market:    { name: 'Рынок', desc: 'Торговля: обмен ресурсами, доход с торговли', hover: 'Позволяет продавать ресурсы\nВместимость рынка: 3000\nПозволяет мгновенно обменивать ресурсы\nДает доступ к аукциону кристаллов', cost: { gold: 200, wood: 200, stone: 200 }, buildTime: 100, builders: 50, maxPerCity: 1 },
  tower:     { name: 'Башня', desc: 'Защита города: увеличивает оборону', hover: 'В бою атакует вражеские войска при осаде Вашего владения: 600 - 700', cost: { gold: 2000, wood: 8000, stone: 3000, steel: 200 }, buildTime: 21600, builders: 500 },
  spy:       { name: 'Разведка', desc: 'Шпионаж: разведка и тайные операции', hover: 'Шпионаж: разведка и тайные операции', cost: { wood: 90, stone: 60, gold: 120 }, buildTime: 21600, builders: 200 },

  house:     { name: 'Жилище', desc: 'Увеличивает население', hover: 'Увеличивает количество жилых мест для населения на 100\nУвеличивает прирост населения в жилищах на 2/час', cost: { wood: 500 }, buildTime: 80, builders: 50 },
  diplomacy: { name: 'Дипломатический корпус', desc: 'Дипломатические связи', hover: 'Позволяет заключать союзы', cost: { gold: 5000 }, buildTime: 3600, builders: 100, limit: 'Строится только в столице', maxPerCity: 1, onlyCity: true },
  temple:    { name: 'Храм', desc: 'Духовный центр города', hover: 'Позволяет воскрешать погибших защитников: 30%', cost: { stone: 800 }, buildTime: 3600, builders: 200, maxPerCity: 1 },
  clan:      { name: 'Владения клана', desc: 'Клановые владения', hover: 'Позволяет распределять захваченные кланом ресурсы между членами клана\nХранит клановые ресурсы: 100000', cost: { stone: 30000, steel: 5000 }, buildTime: 21600, builders: 200, limit: 'Строится только главой зарегистрированного клана' },
  vault:     { name: 'Хранилище ценностей', desc: 'Хранилище ценностей', hover: 'Хранит артефакты\nВместимость: 10', cost: { wood: 100 }, buildTime: 100, builders: 200, limit: 'Строится только в столице', maxPerCity: 1, onlyCity: true },
  tavern:    { name: 'Трактир', desc: 'Отдых и слухи', hover: 'Позволяет нанимать героев', cost: { gold: 10000, wood: 20000, stone: 20000, steel: 3000 }, buildTime: 86400, builders: 2000, limit: 'Строится только в столице', maxPerCity: 1, onlyCity: true },
  dungeon:   { name: 'Казематы', desc: 'Темница для пленников', hover: 'Позволяет захватывать в плен вражеских героев\nШанс захвата зависит от доли потерь атакующего и уровня Казематов\nВместимость: 1', cost: { wood: 100000, stone: 50000 }, buildTime: 259200, builders: 2000, maxPerCity: 1 },

  servants:             { name: 'Училище служителей',  desc: 'Обучение служителей', hover: 'Позволяет тренировать служителей\nСтоимость тренировки: 10 золота, 8 дерева, 1 еда, 4 населения\nЖалование: 0.1/час\nВремя: 20:00\nОчередь заказа: 30', cost: { gold: 500, wood: 1000 }, buildTime: 21600, builders: 200 },
  sword_academy:        { name: 'Академия меча',       desc: 'Обучение воинов', hover: 'Позволяет тренировать воинов\nСтоимость тренировки: 15 золота, 15 дерева, 20 еды, 25 населения\nЖалование: 0.4/час\nВремя: 30:00\nОчередь заказа: 20', cost: { gold: 500, wood: 3000 }, buildTime: 21600, builders: 200 },
  cavalry_barracks:     { name: 'Конюшня', desc: 'Обучение кавалерии', hover: 'Позволяет тренировать всадников\nСтоимость тренировки: 28 золота, 36 еды, 2 стали, 28 населения\nЖалование: 0.6/час\nВремя: 1:00:00\nОчередь заказа: 10', cost: { gold: 5000, wood: 5000, stone: 2500 }, buildTime: 21600, builders: 800 },
  sky_academy:          { name: 'Академия небес',      desc: 'Элитное обучение', hover: 'Позволяет тренировать летающих\nСтоимость тренировки: 32 золота, 32 еды, 8 стали, 32 населения\nЖалование: 0.7/час\nВремя: 2:00:00\nОчередь заказа: 5', cost: { gold: 5000, wood: 10000, stone: 10000 }, buildTime: 21600, builders: 1200 },
  archer_barracks:      { name: 'Казарма стрелков',    desc: 'Обучение стрелков', hover: 'Позволяет тренировать стрелков\nСтоимость тренировки: 28 золота, 20 еды, 28 стали, 12 населения\nЖалование: 0.9/час\nВремя: 3:00:00\nОчередь заказа: 4', cost: { gold: 10000, wood: 15000, stone: 15000 }, buildTime: 21600, builders: 1400 },
  monastery:            { name: 'Монастырь',           desc: 'Духовная и боевая подготовка', hover: 'Позволяет тренировать монахов\nСтоимость тренировки: 48 золота, 360 еды, 56 стали, 16 населения\nЖалование: 6.1/час\nВремя: 7:30:00\nОчередь заказа: 3', cost: { gold: 5000, stone: 20000, steel: 2000 }, buildTime: 43200, builders: 2000 },

  merchant_school:      { name: 'Купеческое училище',  desc: 'Обучение купцов', hover: 'Позволяет тренировать торговцев\nСтоимость тренировки: 1000 золота, 100 населения\nВремя: 1:00:00\nПодготавливает: 1', cost: { gold: 1000 }, buildTime: 3600, builders: 200 },
  scout_house:          { name: 'Дом разведчиков',     desc: 'Подготовка разведчиков', hover: 'Позволяет тренировать разведчиков\nСтоимость тренировки: 50 золота, 5 населения\nВремя: 7:00\nПодготавливает: 10', cost: { gold: 500, stone: 400 }, buildTime: 3600, builders: 200 },
  watch_yard:           { name: 'Двор дозорных',       desc: 'Подготовка дозорных', hover: 'Позволяет тренировать дозорных\nСтоимость тренировки: 300 золота, 20 населения\nВремя: 3:00:00\nПодготавливает: 10', cost: { gold: 2000, stone: 2000 }, buildTime: 3600, builders: 250 },
  discovery_academy:    { name: 'Академия открытий',   desc: 'Исследования и открытия', hover: 'Позволяет тренировать исследователей\nСтоимость тренировки: 10 золота, 250 еды, 50 населения\nВремя: 1:30:00\nПодготавливает: 1', cost: { gold: 4000, stone: 1000 }, buildTime: 21600, builders: 200 },
  construction_academy: { name: 'Строительная академия', desc: 'Обучение строителей', hover: 'Позволяет тренировать застройщиков\nСтоимость тренировки: 1000 золота, 1000 дерева, 1000 камня, 200 населения\nВремя: 72:00:00\nПодготавливает: 1', cost: { gold: 2000, wood: 4000, stone: 2000, steel: 250 }, buildTime: 21600, builders: 200, limit: 'Строится только в столице', maxPerCity: 1, onlyCity: true },
  vision_sanctuary:     { name: 'Святилище видений',   desc: 'Святилище видений и предсказаний', hover: 'Позволяет тренировать провидцев\nСтоимость тренировки: 10 золота, 10 еды, 20 населения\nВремя: 8:20\nПодготавливает: 4', cost: { stone: 400 }, buildTime: 21600, builders: 200, limit: 'Строится только в посёлке, подземном владении, гарнизоне', onlySettlement: true },
  reflection_chamber:   { name: 'Палата отражений',    desc: 'Палата отражений и тайных знаний', hover: 'Позволяет тренировать отражателей\nСтоимость тренировки: 50 золота, 50 еды, 50 населения\nВремя: 4:00:00\nПодготавливает: 4', cost: { stone: 800 }, buildTime: 21600, builders: 200, limit: 'Строится только в клановой крепости, посёлке, подземном владении, гарнизоне', onlySettlement: true },

  fortification:        { name: 'Укрепление',          desc: 'Укрепление обороны города', hover: 'Увеличивает защиту Вашего гарнизона: +2\nДо боя уничтожает вражеские войска при осаде Вашего владения: 30 войск', cost: { gold: 500, wood: 5000, stone: 1000 }, buildTime: 21600, builders: 250 },
  magic_bastion:        { name: 'Магический бастион',  desc: 'Магическая защита города', hover: 'В бою атакует вражеские войска при осаде Вашего владения\nСила атаки зависит от общей атаки Вашего гарнизона: 100–150%', cost: { wood: 20000, stone: 10000, steel: 500 }, buildTime: 86400, builders: 1000 },
};

const BUILD_TABS: { key: string; label: string; items: BuildingKey[] }[] = [
  { key: 'dobyvayushchie', label: 'Добывающие', items: ['alchemist', 'sawmill', 'quarry', 'goldmine', 'farm', 'steelmine'] },
  { key: 'municipalnye', label: 'Муниципальные', items: ['house', 'market', 'warehouse', 'diplomacy', 'temple', 'clan', 'vault', 'tavern', 'dungeon'] },
  { key: 'boevye', label: 'Боевые', items: ['servants', 'sword_academy', 'cavalry_barracks', 'sky_academy', 'archer_barracks', 'monastery'] },
  { key: 'specialnye', label: 'Специальные', items: ['merchant_school', 'scout_house', 'watch_yard', 'discovery_academy', 'construction_academy', 'vision_sanctuary', 'reflection_chamber'] },
  { key: 'zashchitnye', label: 'Защитные', items: ['tower', 'fortification', 'magic_bastion'] },
];

const UNIT_NAMES: Record<UnitKey, { name: string; icon: string }> = {
  warrior:  { name: 'Воин',      icon: '🗡' },
  archer:   { name: 'Стрелок',   icon: '🏹' },
  cavalry:  { name: 'Всадник', icon: '🐎' },
  servants: { name: 'Служитель', icon: '👤' },
  sky:      { name: 'Летающий',  icon: '🦅' },
  monk:     { name: 'Монах',     icon: '🙏' },
  merchant: { name: 'Купец',     icon: '🛒' },
  scout:    { name: 'Разведчик', icon: '🔍' },
  watchman: { name: 'Дозорный',  icon: '👁' },
  researcher: { name: 'Исследователь', icon: '🔬' },
  builder:    { name: 'Застройщик', icon: '🧱' },
  seer:       { name: 'Провидец', icon: '🔮' },
  reflector:  { name: 'Отражатель', icon: '🪞' },
};

const UNIT_STATS: Record<UnitKey, { attack: number; defense: number; health: number }> = {
  servants: { attack: 0,  defense: 0, health: 10 },
  warrior:  { attack: 10, defense: 0, health: 30 },
  cavalry:  { attack: 10, defense: 0, health: 40 },
  sky:      { attack: 15, defense: 0, health: 60 },
  archer:   { attack: 50, defense: 0, health: 15 },
  monk:     { attack: 2,  defense: 0, health: 20 },
  merchant: { attack: 0,  defense: 0, health: 10 },
  scout:     { attack: 0,  defense: 0, health: 10 },
  watchman: { attack: 0,  defense: 0, health: 10 },
  researcher: { attack: 0,  defense: 0, health: 10 },
  builder:    { attack: 0,  defense: 0, health: 10 },
  seer:       { attack: 0,  defense: 0, health: 10 },
  reflector:  { attack: 0,  defense: 0, health: 10 },
};

const UNIT_ICONS: Record<UnitKey, string> = {
  servants: icoServants,
  warrior:  icoWarrior,
  cavalry:  icoCavalry,
  sky:      icoSky,
  archer:   icoArcher,
  monk:     icoMonk,
  merchant: icoMerchant,
  scout: unitScoutImg,
  watchman: unitWatchmanImg,
  researcher: unitResearcherImg,
  builder: unitBuilderImg,
  seer: unitSeerImg,
  reflector: unitReflectorImg,
};

const UNIT_TARGETS: Record<UnitKey, { beats: UnitKey[]; beatenBy: UnitKey[]; note?: string }> = {
  servants: { beats: [], beatenBy: [], note: 'Вмещает 50 единиц ресурсов' },
  warrior:  { beats: ['archer'],  beatenBy: ['cavalry'] },
  cavalry:  { beats: ['warrior'], beatenBy: ['sky'] },
  sky:      { beats: ['cavalry'], beatenBy: ['archer'] },
  archer:   { beats: ['sky'],     beatenBy: ['warrior'] },
    monk:     { beats: [], beatenBy: [], note: 'Воскрешает 3 персонажей после боя' },
  merchant: { beats: [], beatenBy: [], note: 'Торговец' },
  scout: { beats: [], beatenBy: [], note: 'Разведчик' },
  watchman: { beats: [], beatenBy: [], note: 'Дозорный' },
  researcher: { beats: [], beatenBy: [], note: 'Исследователь' },
  builder:    { beats: [], beatenBy: [], note: 'Застройщик' },
  seer:       { beats: [], beatenBy: [], note: 'Провидец' },
  reflector:  { beats: [], beatenBy: [], note: 'Палата отражений и тайных знаний' },
};

const UNIT_COSTS: Record<UnitKey, { gold?: number; wood?: number; stone?: number; food?: number; steel?: number; population: number }> = {
  warrior:  { gold: 30, food: 20, population: 2 },
  archer:   { gold: 40, food: 25, population: 2 },
  cavalry:  { gold: 60, food: 40, population: 2 },
  servants: { gold: 10, wood: 8, food: 1, population: 4 },
  sky:      { gold: 40, food: 40, steel: 10, population: 40 },
  monk:     { gold: 60, food: 450, steel: 70, population: 20 },
  merchant: { gold: 1000, population: 100 },
  scout: { gold: 50, population: 5 },
  watchman: { gold: 300, population: 20 },
  researcher: { gold: 10, food: 250, population: 50 },
  builder:    { gold: 1000, wood: 1000, stone: 1000, population: 200 },
  seer:       { gold: 10, food: 10, population: 20 },
  reflector:  { gold: 50, food: 50, population: 50 },
};

const TEMPLE_RESURRECT_PCT = [30, 33, 37, 40, 43, 47, 50];
const MAGIC_BASTION_PCT = [100, 105, 110, 120, 130, 140, 150];
const DUNGEON_CAPTURE_MULT = [1, 2, 3, 4, 5, 7, 10];

const RECRUIT_MAP: Record<string, UnitKey[]> = {
  barracks: ['warrior', 'archer', 'cavalry'],
  sword_academy: ['warrior'],
  archer_barracks: ['archer'],
  cavalry_barracks: ['cavalry'],
  servants: ['servants'],
  sky_academy: ['sky'],
  monastery: ['monk'],
  merchant_school: ['merchant'],
  vision_sanctuary: ['seer'],
  reflection_chamber: ['reflector'],
};

const RESOURCE_NAMES: Record<string, string> = {
  gold: 'Золото', wood: 'Дерево', stone: 'Камень', food: 'Еда', science: 'Наука', steel: 'Сталь', population: 'Население',
};

const RESOURCE_ICONS: Record<string, string> = {
  gold: iconGold, wood: iconWood, stone: iconStone, food: iconFood, steel: iconSteel, science: iconCrystal, population: iconPopulation,
};

async function api(path: string, method = 'GET', body?: any, token?: string) {
  const headers: any = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Ошибка сервера');
  return data;
}

function getBuildingOutputText(type: BuildingKey, level: number): string {
  const lvl = Math.max(1, level);
  switch (type) {
    case 'sawmill':   return `${15 + 3 * (lvl - 1)}/час`;
    case 'quarry':    return `${15 + 3 * (lvl - 1)}/час`;
    case 'farm':      return `${15 + 5 * (lvl - 1)}/час`;
    case 'goldmine':  return `${45 + 9 * (lvl - 1)}/час`;
    case 'steelmine': return `${6 + 5 * (lvl - 1)}/час`;
    case 'alchemist': return `${5 * lvl}/час`;
    case 'warehouse': return `${Math.floor(10000 * (2 + 0.5 * (lvl - 1)))}`;
    case 'townhall':  return `${300 + (lvl - 1) * 100} чел.`;
    case 'barracks':  return 'Найм войск';
    case 'tower': {
      const mins = [600, 1100, 2000, 3200, 4800, 7000, 10000];
      const maxs = [700, 1200, 2500, 3900, 5800, 8500, 12000];
      const idx = Math.max(0, Math.min(6, lvl - 1));
      return `${mins[idx]} - ${maxs[idx]}`;
    }
    case 'market':    return 'Торговля';
    case 'spy':       return 'Разведка';
    case 'house':     return `+${10 * lvl} чел.`;
    case 'diplomacy': return 'Дипломатия';
    case 'temple':    return `Воскрешение: ${TEMPLE_RESURRECT_PCT[Math.max(0, Math.min(6, lvl - 1))]}%`;
    case 'clan':      return 'Клан';
    case 'vault':     return 'Хранилище';
    case 'tavern':    return 'Найм героев';
    case 'dungeon':   return `Вместимость: ${lvl} / x${DUNGEON_CAPTURE_MULT[Math.max(0, Math.min(6, lvl - 1))]}`;
    case 'servants':             return 'Служители';
    case 'sword_academy':        return 'Воины';
    case 'cavalry_barracks':     return 'Обучение всадников';
    case 'sky_academy':          return 'Обучение летающих';
    case 'archer_barracks':      return 'Обучение стрелков';
    case 'monastery':            return 'Обучение монахов';
    case 'merchant_school':      return 'Купцы';
    case 'scout_house':          return 'Разведчики';
    case 'watch_yard':           return 'Дозорные';
    case 'discovery_academy':    return 'Открытия';
    case 'construction_academy': return 'Строители';
    case 'vision_sanctuary':     return 'Видения';
    case 'reflection_chamber':   return 'Отражения';
    case 'fortification':        return `Защита +${1 + lvl} / потери ${30 * lvl}`;
    case 'magic_bastion':        return `Атака: ${MAGIC_BASTION_PCT[Math.max(0, Math.min(6, lvl - 1))]}% гарнизона`;
    default:          return '—';
  }
}

const BUILDING_IMAGE: Partial<Record<BuildingKey, string>> = {
  sawmill: iconSawmill,
  quarry: iconQuarry,
  goldmine: iconGoldmine,
  steelmine: iconSteelmine,
  warehouse: iconWarehouse,
  farm: iconFarm,
  alchemist: iconAlchemist,
  market: iconMarket,
  tower: iconTower,
  spy: iconSpy,
  house: iconHouse,
  diplomacy: iconDiplomacy,
  temple: iconTemple,
  clan: iconClan,
  vault: iconVault,
  tavern: iconTavern,
  dungeon: iconDungeon,
  servants: iconServants,
  sword_academy: iconSwordAcademy,
  cavalry_barracks: iconCavalryBarracks,
  sky_academy: iconSkyAcademy,
  archer_barracks: iconArcherBarracks,
  monastery: iconMonastery,
  merchant_school: iconMerchantSchool,
  scout_house: iconScoutHouse,
  watch_yard: iconWatchYard,
  discovery_academy: iconDiscoveryAcademy,
  construction_academy: iconConstructionAcademy,
  vision_sanctuary: iconVisionSanctuary,
  reflection_chamber: iconReflectionChamber,
  fortification: iconFortification,
  magic_bastion: iconMagicBastion,
};

function BuildingVisual({ type, size = 24, forHex = false }: { type: BuildingKey; size?: number; forHex?: boolean }) {
  const img = type === 'townhall' ? townhallImg : BUILDING_IMAGE[type];
  const [imgError, setImgError] = useState(false);

  if (img && !imgError) {
    return (
      <img
        src={img}
        alt={type}
        draggable={false}
        onError={() => setImgError(true)}
        style={{
          width: size, height: size, objectFit: 'contain', pointerEvents: 'none', display: 'block',
          filter: forHex ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.8))' : 'none',
        }}
      />
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <rect x="12" y="28" width="40" height="28" fill="#8a8070" stroke="#2a1a0a" strokeWidth="2" />
      <path d="M8 28 L32 10 L56 28 Z" fill="#8a2a1a" stroke="#2a1a0a" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function getWallImage(type: 'straight' | 'corner' | 'gate', angle: number, gateOpen: boolean) {
  const a = ((angle % 360) + 360) % 360;
  if (type === 'straight') {
    if (a < 22.5 || a >= 337.5) return wallH;
    if (a < 67.5) return wallDR;
    if (a < 112.5) return wallV;
    if (a < 157.5) return wallDL;
    if (a < 202.5) return wallH;
    if (a < 247.5) return wallDR;
    if (a < 292.5) return wallV;
    return wallDL;
  }
  if (type === 'corner') {
    if (a < 45 || a >= 315) return wallCorner1;
    if (a < 135) return wallCorner2;
    if (a < 225) return wallCorner3;
    return wallCorner4;
  }
  return gateOpen ? wallGateOpen : wallGateClosed;
}

let SERVER_CLOCK_OFFSET = 0;

function formatClock(ms: number) {
  const d = new Date(ms);
  const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
  const day = d.getDate();
  const mon = months[d.getMonth()];
  const h = String(d.getHours()).padStart(2, '0');
  const m = String(d.getMinutes()).padStart(2, '0');
  const s = String(d.getSeconds()).padStart(2, '0');
  return `${day} ${mon} ${h}:${m}:${s}`;
}

function formatTime(ms: number) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function clampMenuPos(x: number, y: number) {
  const margin = 105;
  const maxX = typeof window !== 'undefined' ? window.innerWidth - margin : x;
  const maxY = typeof window !== 'undefined' ? window.innerHeight - margin : y;
  return {
    x: Math.max(margin, Math.min(maxX, x)),
    y: Math.max(margin, Math.min(maxY, y)),
  };
}

const WALL_SIZE = 64;

const RES_KEYS = ['gold', 'wood', 'stone', 'food', 'steel'] as const;

function getStorageDist(): number[] {
  const raw = localStorage.getItem('storageDist_v1');
  if (raw) {
    try {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr) && arr.length === RES_KEYS.length && arr.every((v) => typeof v === 'number' && isFinite(v) && v >= 0)) {
        const sum = arr.reduce((a, b) => a + b, 0);
        if (sum > 0) return arr.map((v) => v / sum);
      }
    } catch {}
  }
  return RES_KEYS.map(() => 0.2);
}

type WallObj = { id: number; type: 'straight' | 'corner' | 'gate'; x: number; y: number; angle: number; gateOpen?: boolean };

function LoginScreen({ onLogin, onRegister }: { onLogin: (token: string) => void; onRegister: (token: string) => void }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const body: any = { username: username.trim(), password };
      if (isRegister) body.email = email.trim();
      const data = await api(isRegister ? '/api/register' : '/api/login', 'POST', body);
      if (remember) localStorage.setItem('token', data.token);
      if (isRegister) onRegister(data.token); else onLogin(data.token);
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Georgia, serif', color: '#f0e6d2', overflow: 'hidden', zIndex: 9999 }}>
      <video src={castleVideo} autoPlay loop muted playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.6) 65%, rgba(0,0,0,0.9) 100%)', pointerEvents: 'none' }} />

      <div style={{ position: 'absolute', top: '6%', left: '50%', transform: 'translateX(-50%)', padding: '10px 32px', borderRadius: 40, background: 'rgba(20, 35, 20, 0.85)', border: '2px solid #6ba368', boxShadow: '0 0 30px rgba(107,163,104,0.6)', textAlign: 'center', backdropFilter: 'blur(4px)', zIndex: 10 }}>
        <div style={{ fontSize: 'clamp(16px, 2.2vw, 24px)', letterSpacing: '0.08em', color: '#8fd18f', fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,0.9)', whiteSpace: 'nowrap' }}>Мир королевств</div>
        <div style={{ marginTop: 2, fontSize: 10, letterSpacing: '0.35em', color: '#7ec8e3' }}>ЛЕГЕНДА НАЧИНАЕТСЯ ЗДЕСЬ</div>
      </div>

      <form onSubmit={handleSubmit} style={{ position: 'absolute', bottom: '4%', left: '50%', transform: 'translateX(-50%)', width: 'min(420px, 92vw)', background: 'linear-gradient(180deg, rgba(20,30,20,0.95), rgba(10,18,15,0.98))', border: '2px solid #6ba368', borderRadius: 14, padding: '16px 20px', boxShadow: '0 12px 40px rgba(0,0,0,0.85), 0 0 30px rgba(107,163,104,0.3)', display: 'flex', flexDirection: 'column', gap: 8, zIndex: 10 }}>
        <div style={{ textAlign: 'center', fontSize: 15, color: '#7ec8e3', letterSpacing: '0.1em', fontWeight: 700 }}>{isRegister ? 'Регистрация' : 'Вход в королевство'}</div>

        {error && (<div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 11, color: '#ffb0a0', textAlign: 'center' }}>{error}</div>)}

        {isRegister && (<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email (для восстановления пароля)" style={{ width: '100%', padding: '9px 12px', background: '#0e1a14', border: '1px solid #4a7a5a', borderRadius: 6, color: '#d8f0e0', fontSize: 13, fontFamily: 'Georgia, serif', outline: 'none', boxSizing: 'border-box' }} />)}

        <div style={{ display: 'flex', gap: 8 }}>
          <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Имя правителя" autoFocus style={{ flex: 1, padding: '9px 12px', background: '#0e1a14', border: '1px solid #4a7a5a', borderRadius: 6, color: '#d8f0e0', fontSize: 13, fontFamily: 'Georgia, serif', outline: 'none' }} />

          <div style={{ flex: 1, position: 'relative' }}>
            <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Пароль" style={{ width: '100%', padding: '9px 36px 9px 12px', background: '#0e1a14', border: '1px solid #4a7a5a', borderRadius: 6, color: '#d8f0e0', fontSize: 13, fontFamily: 'Georgia, serif', outline: 'none', boxSizing: 'border-box' }} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', cursor: 'pointer', color: '#7ec8e3', fontSize: 16, padding: 4, lineHeight: 1 }}>{showPassword ? '🙈' : '👁'}</button>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: '#8fa898' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} style={{ cursor: 'pointer' }} />Запомнить меня</label>
          <span style={{ color: '#7ec8e3', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => alert('Обратитесь к администратору для восстановления пароля.')}>Забыли пароль?</span>
        </div>

        <button type="submit" disabled={loading} style={{ marginTop: 4, padding: '10px 0', fontSize: 14, letterSpacing: '0.1em', fontFamily: 'Georgia, serif', fontWeight: 700, background: 'linear-gradient(180deg, #8fd18f, #4a7fb8)', color: '#0a1a10', border: '2px solid #7ec8e3', borderRadius: 8, cursor: loading ? 'wait' : 'pointer', boxShadow: '0 4px 16px rgba(107,163,104,0.5)', opacity: loading ? 0.7 : 1 }}>{loading ? '...' : (isRegister ? '⚔ ЗАРЕГИСТРИРОВАТЬСЯ ⚔' : '⚔ ВОЙТИ ⚔')}</button>

        <div style={{ textAlign: 'center', fontSize: 11, color: '#8fa898' }}>
          {isRegister ? 'Уже есть аккаунт?' : 'Нет аккаунта?'}{' '}
          <span style={{ color: '#7ec8e3', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => { setIsRegister(!isRegister); setError(''); }}>{isRegister ? 'Войти' : 'Зарегистрироваться'}</span>
        </div>
      </form>
    </div>
  );
}

function WorldSelectScreen({ onSelect, onLogout }: { onSelect: (worldId: number, worldName: string) => void; onLogout: () => void }) {
  const [worlds, setWorlds] = useState<WorldInfo[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [loading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api('/api/worlds');
        setWorlds(data.worlds || []);
        if (data.worlds && data.worlds.length > 0) setSelected(data.worlds[0].id);
      } catch (err: any) { setError(err.message); }
    };
    load();
  }, []);

  const handleContinue = () => {
    if (!selected) return;
    const world = worlds.find(w => w.id === selected);
    if (!world) return;
    onSelect(world.id, world.name);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Georgia, serif', color: '#f0e6d2', overflow: 'hidden', zIndex: 9999 }}>
      <img src={raceBg} alt="Мир" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.85) 100%)', pointerEvents: 'none' }} />

      <button onClick={onLogout} style={{ position: 'absolute', top: 16, right: 16, zIndex: 20, padding: '8px 16px', background: 'rgba(184,74,58,0.3)', border: '1px solid #b84a3a', borderRadius: 10, color: '#ffb0a0', fontFamily: 'Georgia, serif', fontSize: 12, cursor: 'pointer' }}>Выйти</button>

      <div style={{ position: 'absolute', top: '5%', left: '50%', transform: 'translateX(-50%)', padding: '10px 32px', borderRadius: 40, background: 'rgba(20, 35, 20, 0.85)', border: '2px solid #6ba368', boxShadow: '0 0 30px rgba(107,163,104,0.6)', textAlign: 'center', backdropFilter: 'blur(4px)', zIndex: 10 }}>
        <div style={{ fontSize: 'clamp(16px, 2.2vw, 24px)', letterSpacing: '0.08em', color: '#8fd18f', fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,0.9)', whiteSpace: 'nowrap' }}>Выбор королевства</div>
      </div>

      <div style={{ position: 'relative', zIndex: 10, width: 'min(760px, 94vw)', background: 'linear-gradient(180deg, rgba(20,30,20,0.95), rgba(10,18,15,0.98))', border: '3px solid #6ba368', borderRadius: 16, padding: '20px 24px', boxShadow: '0 20px 60px rgba(0,0,0,0.85), 0 0 40px rgba(107,163,104,0.3)', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {error && (<div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 11, color: '#ffb0a0', textAlign: 'center' }}>{error}</div>)}

        {worlds.map(w => {
          const active = selected === w.id;
          return (
            <button key={w.id} type="button" onClick={() => setSelected(w.id)} style={{ padding: '14px 18px', background: active ? 'linear-gradient(180deg, rgba(143,209,143,0.25), rgba(74,127,184,0.25))' : 'rgba(14,26,20,0.7)', border: active ? '2px solid #7ec8e3' : '1px solid #4a7a5a', borderRadius: 12, cursor: 'pointer', color: active ? '#e8f6ff' : '#b8d0c0', fontFamily: 'Georgia, serif', textAlign: 'left', transition: 'all 0.25s ease', boxShadow: active ? '0 0 20px rgba(126,200,227,0.5)' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: active ? '#8fd18f' : '#c8b898' }}>{w.name}</div>
                <div style={{ fontSize: 12, color: '#e8c547', marginTop: 2, fontWeight: 700 }}>Тип: экономический</div>
                <div style={{ fontSize: 11, color: '#a8d8b8', marginTop: 6, lineHeight: 1.5 }}>Больше награды за задания · Больше Цитаделей на карте · Цитадель слабее</div>
                <div style={{ fontSize: 11, color: '#a8d8b8', marginTop: 4, lineHeight: 1.5 }}>Кристальная заводь: 30 кристаллов/час · Цитадель 6 ур.: 20 000–50 000 кристаллов · Аукцион: 10–150 кристаллов</div>
              </div>
              {active && <div style={{ fontSize: 18, marginTop: 4 }}>✓</div>}
            </button>
          );
        })}

        <button onClick={handleContinue} disabled={!selected || loading} style={{ padding: '12px 0', fontSize: 15, letterSpacing: '0.12em', fontFamily: 'Georgia, serif', fontWeight: 700, background: 'linear-gradient(180deg, #8fd18f, #4a7fb8)', color: '#0a1a10', border: '2px solid #7ec8e3', borderRadius: 10, cursor: !selected || loading ? 'not-allowed' : 'pointer', boxShadow: '0 6px 24px rgba(107,163,104,0.5)', opacity: !selected || loading ? 0.6 : 1 }}>Продолжить →</button>
      </div>
    </div>
  );
}

function RaceSelectScreen({ onSelect, onLogout }: { onSelect: (race: RaceKey) => void; onLogout: () => void }) {
  const playClick = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.type = 'sine'; osc.frequency.value = 660;
      gain.gain.setValueAtTime(0.1, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.15);
    } catch (e) {}
  };
  const [selected, setSelected] = useState<RaceKey>('human');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePlay = async () => {
    const ok = confirm(`Вы уверены, что хотите выбрать расу «${RACES[selected].name}»?\nИзменить её потом будет нельзя.`);
    if (!ok) return;
    playClick();
    setLoading(true); setError('');
    try {
      const token = localStorage.getItem('token');
      await api('/api/set-race', 'POST', { race: selected }, token || undefined);
      onSelect(selected);
    } catch (err: any) { setError(err.message); onSelect(selected); }
    setLoading(false);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Georgia, serif', color: '#f0e6d2', overflow: 'hidden', zIndex: 9999 }}>
      <button onClick={onLogout} style={{ position: 'absolute', top: 16, right: 16, zIndex: 20, padding: '8px 16px', background: 'rgba(184,74,58,0.3)', border: '1px solid #b84a3a', borderRadius: 10, color: '#ffb0a0', fontFamily: 'Georgia, serif', fontSize: 12, cursor: 'pointer' }}>Выйти</button>
      <img src={raceBg} alt="Мир" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.85) 100%)', pointerEvents: 'none' }} />

      <div style={{ position: 'absolute', top: '5%', left: '50%', transform: 'translateX(-50%)', padding: '10px 32px', borderRadius: 40, background: 'rgba(20, 35, 20, 0.85)', border: '2px solid #6ba368', boxShadow: '0 0 30px rgba(107,163,104,0.6)', textAlign: 'center', backdropFilter: 'blur(4px)', zIndex: 10 }}>
        <div style={{ fontSize: 'clamp(16px, 2.2vw, 24px)', letterSpacing: '0.08em', color: '#8fd18f', fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,0.9)', whiteSpace: 'nowrap' }}>Выбор расы</div>
        <div style={{ marginTop: 2, fontSize: 10, letterSpacing: '0.35em', color: '#7ec8e3' }}>КЕМ БУДЕТЕ ПРАВИТЬ?</div>
      </div>

      <div style={{ position: 'relative', zIndex: 10, width: 'min(860px, 94vw)', background: 'linear-gradient(180deg, rgba(20,30,20,0.95), rgba(10,18,15,0.98))', border: '3px solid #6ba368', borderRadius: 16, padding: '20px 24px', boxShadow: '0 20px 60px rgba(0,0,0,0.85), 0 0 40px rgba(107,163,104,0.3)', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {(Object.keys(RACES) as RaceKey[]).map(rk => {
            const r = RACES[rk]; const active = selected === rk;
            return (
              <button key={rk} type="button" onClick={() => { playClick(); setSelected(rk); }} style={{ padding: 0, background: active ? 'linear-gradient(180deg, rgba(143,209,143,0.25), rgba(74,127,184,0.25))' : 'rgba(14,26,20,0.7)', border: active ? '2px solid #7ec8e3' : '1px solid #4a7a5a', borderRadius: 12, cursor: 'pointer', color: active ? '#e8f6ff' : '#b8d0c0', fontFamily: 'Georgia, serif', textAlign: 'center', transition: 'all 0.25s ease', transform: active ? 'scale(1.05)' : 'scale(1)', boxShadow: active ? '0 0 25px rgba(126,200,227,0.7)' : 'none', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ width: '100%', aspectRatio: '1', overflow: 'hidden' }}><img src={r.image} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /></div>
                <div style={{ padding: '6px 4px 8px' }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: active ? '#8fd18f' : '#c8b898' }}>{r.name}</div>
                  <div style={{ fontSize: 10, color: '#7ec8e3', marginTop: 2 }}>{r.bonus1}</div>
                  {r.bonus2 && <div style={{ fontSize: 10, color: '#7ec8e3' }}>{r.bonus2}</div>}
                </div>
              </button>
            );
          })}
        </div>

        <div style={{ background: 'rgba(14,26,20,0.7)', border: '1px solid #4a7a5a', borderRadius: 10, padding: '10px 14px', textAlign: 'center', fontSize: 13, color: '#c8b898' }}>
          <div><span style={{ color: '#8fd18f', fontWeight: 700 }}>{RACES[selected].name}</span> — {RACES[selected].desc}</div>
          <div style={{ marginTop: 6, fontSize: 12, color: '#7ec8e3' }}>Бонусы: {RACES[selected].bonus1}</div>
        </div>

        {error && (<div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 11, color: '#ffb0a0', textAlign: 'center' }}>{error}</div>)}

        <button onClick={handlePlay} disabled={loading} style={{ padding: '12px 0', fontSize: 15, letterSpacing: '0.12em', fontFamily: 'Georgia, serif', fontWeight: 700, background: 'linear-gradient(180deg, #8fd18f, #4a7fb8)', color: '#0a1a10', border: '2px solid #7ec8e3', borderRadius: 10, cursor: loading ? 'wait' : 'pointer', boxShadow: '0 6px 24px rgba(107,163,104,0.5)', opacity: loading ? 0.7 : 1 }}>{loading ? '...' : '⚔ ИГРАТЬ ⚔'}</button>
      </div>
    </div>
  );
}

function AdminPanel({ token, onRefresh }: { token: string; onRefresh?: () => void }) {
  const [players, setPlayers] = useState<AdminPlayer[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [resPlayerId, setResPlayerId] = useState<number | ''>('');
  const [resType, setResType] = useState<string>('gold');
  const [resAmount, setResAmount] = useState<number>(100);
  const [cryPlayerId, setCryPlayerId] = useState<number | ''>('');
  const [cryAmount, setCryAmount] = useState<number>(10);

  const loadPlayers = async () => {
    try { const data = await api('/api/admin/players', 'GET', undefined, token); setPlayers(data.players || []); } catch (err: any) { setError(err.message); }
  };
  useEffect(() => { loadPlayers(); }, []);

  const giveResources = async () => {
    if (!resPlayerId) { setError('Выберите игрока'); return; }
    setError(''); setMessage(''); setLoading(true);
    try {
      await api('/api/admin/resources', 'POST', { playerId: resPlayerId, resource: resType, amount: Number(resAmount) }, token);
      setMessage(`Выдано ${resAmount} ${RESOURCE_NAMES[resType]} игроку #${resPlayerId}`);
      await loadPlayers();
      if (onRefresh) onRefresh();
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  const giveCrystals = async () => {
    if (!cryPlayerId) { setError('Выберите игрока'); return; }
    setError(''); setMessage(''); setLoading(true);
    try {
      await api('/api/admin/crystals', 'POST', { playerId: cryPlayerId, amount: Number(cryAmount) }, token);
      setMessage(`Выдано ${cryAmount} кристаллов игроку #${cryPlayerId}`);
      await loadPlayers();
      if (onRefresh) onRefresh();
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  const resetRace = async (playerId: number, username: string) => {
    if (!confirm(`Сбросить расу игроку ${username}? Он сможет выбрать расу заново при следующем входе.`)) return;
    setError(''); setMessage(''); setLoading(true);
    try {
      await api('/api/admin/reset-race', 'POST', { playerId }, token);
      setMessage(`Раса игрока ${username} сброшена`);
      await loadPlayers();
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  const clearBuildings = async () => {
    if (!confirm('Удалить ВСЕ здания (кроме ратуши) у вашего города и освободить все клетки? Это действие нельзя отменить.')) return;
    setError(''); setMessage(''); setLoading(true);
    try {
      await api('/api/admin/clear-buildings', 'POST', {}, token);
      setMessage('Все здания (кроме ратуши) удалены, клетки освобождены.');
      if (onRefresh) onRefresh();
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

    const cleanupOrphans = async () => {
    if (!confirm('Удалить «мусорные» здания, которые не привязаны ни к одной клетке? (Ратуша и нормальные здания не тронутся.)')) return;
    setError(''); setMessage(''); setLoading(true);
    try {
      const data = await api('/api/admin/cleanup-orphan-buildings', 'POST', {}, token);
      setMessage(`Удалено мусорных зданий: ${data.deleted || 0}`);
      if (onRefresh) onRefresh();
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

    const saveLayoutAsTemplate = async () => {
    if (!confirm('Сохранить текущую раскладку города как эталон для всех новых игроков?')) return;
    setError(''); setMessage(''); setLoading(true);
    try {
      const keys = [
        'citySceneBase', 'sceneBaseNormalized_v1', 'cityWallsCentered_v1',
        'wallObjects', 'tilePoints', 'tilePointCount',
        'thX', 'thY', 'thSize', 'defaultHexSize', 'hexGridEdit',
        'wallZoom', 'bgZoom', 'panelHotspotsEdit_v3',
        'gateState', 'gateEndTime',
      ];
      const data: Record<string, string | null> = {};
      for (const k of keys) {
        let v = localStorage.getItem(k);
        if (k === 'hexGridEdit' && v) {
          try {
            const parsed = JSON.parse(v);
            const clean: Record<string, any> = {};
            for (const [hk, hv] of Object.entries(parsed)) {
              if (/^city-\d+$/.test(hk)) clean[hk] = hv;
              else if (/^settlement-[0-3]-\d+$/.test(hk)) clean[hk] = hv;
            }
            v = JSON.stringify(clean);
          } catch {}
        }
        data[k] = v;
      }
      await api('/api/layout', 'POST', { data }, token);
      localStorage.setItem('layoutApplied_v1', '1');
      setMessage('Эталон сохранён. Новые игроки получат его при первом входе.');
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  const finishAllBuildings = async () => {
    setError(''); setMessage(''); setLoading(true);
    try {
      const data = await api('/api/admin/finish-buildings', 'POST', {}, token);
      setMessage(`Завершено строек: ${data.finished || 0}`);
      if (onRefresh) onRefresh();
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  return (
    <div style={{ position: 'absolute', inset: 0, padding: 20, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h2 style={{ fontSize: 22, color: '#e8c547', textAlign: 'center', textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>👑 Панель администратора</h2>

      {error && <div style={{ background: 'rgba(184,74,58,0.5)', border: '1px solid #b84a3a', borderRadius: 8, padding: 8, color: '#ffb0a0', textAlign: 'center' }}>{error}</div>}
      {message && <div style={{ background: 'rgba(74,127,184,0.4)', border: '1px solid #7ec8e3', borderRadius: 8, padding: 8, color: '#a0d8ff', textAlign: 'center' }}>{message}</div>}

      <div style={{ background: 'rgba(30,22,16,0.92)', border: '2px solid #c9a227', borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 15, color: '#e8c547', fontWeight: 700, marginBottom: 10 }}>📦 Выдать ресурсы</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <select value={resPlayerId} onChange={e => setResPlayerId(e.target.value ? Number(e.target.value) : '')} style={{ padding: 8, background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif' }}>
            <option value="">— игрок —</option>
            {players.map(p => <option key={p.id} value={p.id}>#{p.id} {p.username}</option>)}
          </select>
          <select value={resType} onChange={e => setResType(e.target.value)} style={{ padding: 8, background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif' }}>
            {Object.keys(RESOURCE_NAMES).map(k => <option key={k} value={k}>{RESOURCE_NAMES[k]}</option>)}
          </select>
          <input type="number" value={resAmount} onChange={e => setResAmount(Number(e.target.value))} style={{ padding: 8, width: 100, background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif' }} />
          <button onClick={giveResources} disabled={loading} style={{ padding: '8px 16px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Выдать</button>
        </div>
      </div>

      <div style={{ background: 'rgba(30,22,16,0.92)', border: '2px solid #c9a227', borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 15, color: '#e8c547', fontWeight: 700, marginBottom: 10 }}>💎 Выдать кристаллы</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <select value={cryPlayerId} onChange={e => setCryPlayerId(e.target.value ? Number(e.target.value) : '')} style={{ padding: 8, background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif' }}>
            <option value="">— игрок —</option>
            {players.map(p => <option key={p.id} value={p.id}>#{p.id} {p.username}</option>)}
          </select>
          <input type="number" value={cryAmount} onChange={e => setCryAmount(Number(e.target.value))} style={{ padding: 8, width: 100, background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif' }} />
          <button onClick={giveCrystals} disabled={loading} style={{ padding: '8px 16px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Выдать</button>
        </div>
      </div>

      <div style={{ background: 'rgba(30,22,16,0.92)', border: '2px solid #b84a3a', borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 15, color: '#ffb0a0', fontWeight: 700, marginBottom: 10 }}>🧹 Обслуживание</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button onClick={clearBuildings} disabled={loading} style={{ padding: '10px 20px', background: 'linear-gradient(180deg, #b84a3a, #7a2a20)', color: '#fff', border: '1px solid #b84a3a', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer' }}>Очистить все здания (кроме ратуши)</button>
          <button onClick={cleanupOrphans} disabled={loading} style={{ padding: '10px 20px', background: 'linear-gradient(180deg, #c9a227, #8a6d1a)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer' }}>Удалить мусорные здания</button>
          <button onClick={finishAllBuildings} disabled={loading} style={{ padding: '10px 20px', background: 'linear-gradient(180deg, #ffd24a, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer' }}>⚡ Завершить все стройки</button>
        </div>
      </div>

            <div style={{ background: 'rgba(30,22,16,0.92)', border: '2px solid #7ec8e3', borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 15, color: '#7ec8e3', fontWeight: 700, marginBottom: 10 }}>📐 Эталон раскладки города</div>
        <button onClick={saveLayoutAsTemplate} disabled={loading} style={{ padding: '10px 20px', background: 'linear-gradient(180deg, #7ec8e3, #3a6b9b)', color: '#0a1410', border: '1px solid #7ec8e3', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer' }}>
          💾 Сохранить раскладку как эталон для всех
        </button>
        <div style={{ fontSize: 11, color: '#a89878', marginTop: 8 }}>
          Все новые игроки получат твой город (стены, плитку, гексы, ратушу, посёлки) при первом входе.
        </div>
      </div>

      <div style={{ background: 'rgba(30,22,16,0.92)', border: '2px solid #c9a227', borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 15, color: '#e8c547', fontWeight: 700, marginBottom: 10 }}>📜 Игроки ({players.length})</div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ color: '#a89878', borderBottom: '1px solid #4a3a26' }}>
                <th style={{ textAlign: 'left', padding: 6 }}>#</th>
                <th style={{ textAlign: 'left', padding: 6 }}>Имя</th>
                <th style={{ textAlign: 'left', padding: 6 }}>Роль</th>
                <th style={{ textAlign: 'left', padding: 6 }}>Раса</th>
                <th style={{ textAlign: 'right', padding: 6 }}>Кристаллы</th>
                <th style={{ textAlign: 'right', padding: 6 }}>Действия</th>
              </tr>
            </thead>
            <tbody>
              {players.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid #2a2018', color: '#c8b898' }}>
                  <td style={{ padding: 6 }}>{p.id}</td>
                  <td style={{ padding: 6 }}>{p.username}</td>
                  <td style={{ padding: 6 }}>{p.role === 'admin' ? '👑 админ' : 'игрок'}</td>
                  <td style={{ padding: 6 }}>{p.race || '—'}</td>
                  <td style={{ padding: 6, textAlign: 'right' }}>{p.crystals}</td>
                  <td style={{ padding: 6, textAlign: 'right' }}>
                    <button onClick={() => resetRace(p.id, p.username)} disabled={loading} style={{ padding: '4px 10px', background: 'rgba(184,74,58,0.3)', border: '1px solid #b84a3a', borderRadius: 6, color: '#ffb0a0', fontFamily: 'Georgia, serif', fontSize: 11, cursor: 'pointer' }}>Сбросить расу</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MiniMap({ selectedRegion, ownRegion, onPick, cellSize = 30 }: { selectedRegion: number; ownRegion: number; onPick: (idx: number) => void; cellSize?: number }) {
  const cols = 9, rows = 7;
  const cell = cellSize;
  const w = cols * cell;
  const h = rows * cell;
  return (
    <div style={{ position: 'relative', width: w, height: h, background: 'linear-gradient(180deg, #6a7a4a, #4a5a30)', border: '2px solid #c9a227', borderRadius: 6, boxShadow: 'inset 0 0 24px rgba(0,0,0,0.6), 0 4px 12px rgba(0,0,0,0.6)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.12), transparent 60%), repeating-linear-gradient(45deg, rgba(0,0,0,0.08) 0 8px, transparent 8px 16px)' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(0deg, transparent 0 ${cell - 1}px, rgba(0,0,0,0.35) ${cell - 1}px ${cell}px), repeating-linear-gradient(90deg, transparent 0 ${cell - 1}px, rgba(0,0,0,0.35) ${cell - 1}px ${cell}px)` }} />
      {Array.from({ length: cols * rows }).map((_, i) => {
        const x = i % cols, y = Math.floor(i / cols);
        const isSelected = i === selectedRegion;
        const isOwn = i === ownRegion;
        return (
          <div key={i} onClick={() => onPick(i)} title={`Регион ${i + 1}`} style={{ position: 'absolute', left: x * cell + cell / 2 - 5, top: y * cell + cell / 2 - 5, width: 10, height: 10, borderRadius: 3, background: isOwn ? '#ff4a3a' : (isSelected ? '#ffe07a' : (i % 3 === 0 ? 'rgba(255,224,122,0.45)' : 'transparent')), boxShadow: isOwn ? '0 0 8px #ff4a3a' : (isSelected ? '0 0 8px #ffe07a' : 'none'), cursor: 'pointer' }} />
        );
      })}
      <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(255,255,255,0.15)', borderRadius: 4, pointerEvents: 'none' }} />
    </div>
  );
}

export function GameBottomPanel({
  view, selectedRegion, ownRegion, totalRegions,
  onNav, onLogout, onPickRegion,
  thEditorMode, setThEditorMode,
  gridEditorMode, setGridEditorMode,
  tileMode, setTileMode,
  isAdmin,
}: {
  view: string;
  selectedRegion: number;
  ownRegion: number;
  totalRegions: number;
  onNav: (tab: NavTab) => void;
  onLogout: () => void;
  onPickRegion: (idx: number) => void;
  thEditorMode: boolean;
  setThEditorMode: (v: boolean) => void;
  gridEditorMode: boolean;
  setGridEditorMode: (v: boolean) => void;
  tileMode: boolean;
  setTileMode: (v: boolean) => void;
  isAdmin: boolean;
}) {
  const smallBtn = (label: string, icon: string, onClick: () => void, active = false) => (
    <button onClick={onClick} title={label} style={{ width: 46, height: 46, borderRadius: 10, border: '2px solid #c9a227', background: active ? 'linear-gradient(180deg, #ffe08a, #c9972b)' : 'linear-gradient(180deg, #3a2a18, #1f1408)', color: active ? '#1a1410' : '#ffe07a', fontSize: 34, cursor: 'pointer', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 3px 8px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</button>
  );

  const bigBtn = (label: string, icon: React.ReactNode, onClick: () => void, active = false) => (
    <button onClick={onClick} title={label} style={{ width: 84, height: 56, borderRadius: 10, border: '2px solid #c9a227', background: active ? 'linear-gradient(180deg, #ffe08a, #c9972b)' : 'linear-gradient(180deg, #3a2a18, #1f1408)', color: active ? '#1a1410' : '#ffe07a', cursor: 'pointer', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 4px 10px rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
      {icon}
    </button>
  );

  const imgIcon = (src: string, alt: string, size = 52) => (
    <img src={src} alt={alt} draggable={false} style={{ width: size, height: size, objectFit: 'contain', display: 'block', pointerEvents: 'none' }} />
  );

  return (
    <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 300, background: 'linear-gradient(180deg, #1a2a4a 0%, #0e1a30 60%, #0a1424 100%)', borderTop: '2px solid #c9a227', boxShadow: '0 -8px 30px rgba(0,0,0,0.7)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '8px 16px 10px 16px' }}>
      {view === 'map' && (
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', justifyContent: 'center', width: '100%', maxWidth: 900 }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}>
            <MiniMap selectedRegion={selectedRegion} ownRegion={ownRegion} onPick={onPickRegion} cellSize={30} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 34, height: 26, background: '#0e1a14', border: '2px solid #c9a227', borderRadius: 4, color: '#ffe07a', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{selectedRegion + 1}</div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <button onClick={() => onPickRegion(Math.max(0, selectedRegion - 1))} style={{ width: 22, height: 12, background: '#3a2a18', border: '1px solid #c9a227', color: '#ffe07a', fontSize: 9, cursor: 'pointer', padding: 0, lineHeight: 1 }}>▲</button>
                  <button onClick={() => onPickRegion(Math.min(totalRegions - 1, selectedRegion + 1))} style={{ width: 22, height: 12, background: '#3a2a18', border: '1px solid #c9a227', color: '#ffe07a', fontSize: 9, cursor: 'pointer', padding: 0, lineHeight: 1 }}>▼</button>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 34, height: 26, background: '#0e1a14', border: '2px solid #c9a227', borderRadius: 4, color: '#ffe07a', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{(selectedRegion % 9) + 1}</div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <button onClick={() => onPickRegion(Math.max(0, selectedRegion - 9))} style={{ width: 22, height: 12, background: '#3a2a18', border: '1px solid #c9a227', color: '#ffe07a', fontSize: 9, cursor: 'pointer', padding: 0, lineHeight: 1 }}>▲</button>
                  <button onClick={() => onPickRegion(Math.min(totalRegions - 1, selectedRegion + 9))} style={{ width: 22, height: 12, background: '#3a2a18', border: '1px solid #c9a227', color: '#ffe07a', fontSize: 9, cursor: 'pointer', padding: 0, lineHeight: 1 }}>▼</button>
                </div>
              </div>
              <div style={{ width: 58, height: 58, borderRadius: '50%', border: '2px solid #c9a227', background: 'radial-gradient(circle at 30% 30%, #6a7a4a, #2a3a1a)', position: 'relative', boxShadow: 'inset 0 0 12px rgba(0,0,0,0.6)' }}>
                <div style={{ position: 'absolute', top: 2, left: '50%', transform: 'translateX(-50%)', fontSize: 9, color: '#ffe07a', fontWeight: 700 }}>N</div>
                <div style={{ position: 'absolute', bottom: 2, left: '50%', transform: 'translateX(-50%)', fontSize: 9, color: '#ffe07a', fontWeight: 700 }}>S</div>
                <div style={{ position: 'absolute', left: 2, top: '50%', transform: 'translateY(-50%)', fontSize: 9, color: '#ffe07a', fontWeight: 700 }}>W</div>
                <div style={{ position: 'absolute', right: 2, top: '50%', transform: 'translateY(-50%)', fontSize: 9, color: '#ffe07a', fontWeight: 700 }}>E</div>
                <div style={{ position: 'absolute', left: '50%', top: '50%', width: 6, height: 26, background: 'linear-gradient(180deg, #ff4a3a 50%, #ffe07a 50%)', transform: 'translate(-50%, -50%) rotate(0deg)', borderRadius: 2 }} />
              </div>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 8 }}>
        {smallBtn('Редактор ратуши', '🏰', () => { setThEditorMode(!thEditorMode); setGridEditorMode(false); setTileMode(false); }, thEditorMode)}
        {smallBtn('Редактор сетки', '▦', () => { setGridEditorMode(!gridEditorMode); setThEditorMode(false); setTileMode(false); }, gridEditorMode)}
        {smallBtn('Разметка плитки', '⬡', () => { setTileMode(!tileMode); setThEditorMode(false); setGridEditorMode(false); }, tileMode)}

        {bigBtn('Миссии', imgIcon(iconBtnMissions, 'Миссии', 52), () => onNav('missions'))}
        {bigBtn('Магазин', imgIcon(iconBtnShop, 'Магазин', 52), () => onNav('shop'))}
        {bigBtn('Наука', imgIcon(icoMonk, 'Наука', 52), () => onNav('science'))}
        {bigBtn(view === 'city' ? 'На карту' : 'В город', imgIcon(view === 'city' ? iconBtnMap : iconBtnCity, 'Карта', 52), () => onNav(view === 'city' ? 'map' : 'city'))}
      </div>

           {isAdmin && (
        <button onClick={() => onNav('ratings')} title="Админ" style={{ position: 'absolute', left: 14, bottom: 12, width: 54, height: 54, borderRadius: 10, border: '2px solid #c9a227', background: 'linear-gradient(180deg, #3a2a18, #1f1408)', cursor: 'pointer', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 3px 8px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
          {imgIcon(iconBtnAdmin, 'Админ', 48)}
        </button>
      )}

      <div title="Время сервера" style={{ position: 'absolute', left: 78, bottom: 16, padding: '8px 14px', background: 'linear-gradient(180deg, #3a2414 0%, #1a0e06 100%)', border: '2px solid #c9a227', borderRadius: 8, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 3px 8px rgba(0,0,0,0.65)', color: '#ffe07a', fontFamily: 'Georgia, serif', fontSize: 15, fontWeight: 700, letterSpacing: '0.03em', textShadow: '0 1px 3px rgba(0,0,0,0.95)', whiteSpace: 'nowrap', zIndex: 310, pointerEvents: 'none' }}>
        {formatClock(Date.now() + SERVER_CLOCK_OFFSET)}
      </div>

            <button
        onClick={() => {
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen?.().catch(() => {});
          } else {
            document.exitFullscreen?.().catch(() => {});
          }
        }}
        title="Полный экран"
        style={{
          position: 'absolute',
          right: 78,
          bottom: 12,
          width: 54,
          height: 54,
          backgroundImage: `url(${frameFullscreenImg})`,
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
          backgroundColor: 'transparent',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.8))',
        }}
      >
                <img
          src={iconFullscreenImg}
          alt="Полный экран"
          draggable={false}
          style={{
            width: '76%',
            height: '76%',
            objectFit: 'cover',
            pointerEvents: 'none',
            marginTop: '6%',
            borderRadius: 6,
            border: '2px solid #c9a227',
          }}
        />
      </button>

      <button onClick={onLogout} title="Выйти" style={{ position: 'absolute', right: 14, bottom: 12, width: 54, height: 54, borderRadius: 10, border: '2px solid #ff8a7a', background: 'radial-gradient(circle at 30% 25%, #e06a5a, #7a2a20 75%)', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
        {imgIcon(iconBtnExit, 'Выход', 48)}
      </button>
    </div>
  );
}

function BuildingRadialMenu({
  type, level, x, y, onEnter, onUpgrade, onDemolish, onClose,
}: {
  type: BuildingKey;
  level: number;
  x: number;
  y: number;
  onEnter: () => void;
  onUpgrade: () => void;
  onDemolish: () => void;
  onClose: () => void;
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const gradId = `radialGold-${uid}`;
  const isTownhall = type === 'townhall';
  const hideUpgrade = type === 'construction_academy' || type === 'tavern' || (type === 'townhall' && level >= 5);

  const roundBtn = (
    iconSrc: string,
    label: string,
    onClick: () => void,
    opts?: { size?: number; danger?: boolean; title?: string }
  ) => {
    const sz = opts?.size ?? 38;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
        <button
          onClick={(e) => { e.stopPropagation(); onClick(); }}
          title={opts?.title || label}
          style={{
            width: sz,
            height: sz,
            borderRadius: '50%',
            border: opts?.danger ? '2px solid #e06a5a' : '2px solid #e8c547',
            background: opts?.danger
              ? 'radial-gradient(circle at 35% 30%, #6b231b, #220a07 80%)'
              : 'radial-gradient(circle at 35% 30%, #3a2e1a, #120c05 80%)',
            boxShadow: opts?.danger
              ? 'inset 0 1px 4px rgba(255,150,130,0.35), 0 0 8px rgba(224,106,90,0.55)'
              : 'inset 0 1px 4px rgba(255,235,160,0.35), 0 0 8px rgba(232,197,71,0.55)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 2,
          }}
        >
          <img
            src={iconSrc}
            alt={label}
            draggable={false}
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
            style={{ width: sz * 0.6, height: sz * 0.6, objectFit: 'contain', display: 'block', pointerEvents: 'none' }}
          />
        </button>
        <span
          style={{
            fontSize: 9,
            fontWeight: 700,
            color: '#fff3cc',
            textShadow: '0 1px 2px #000, 0 0 4px #000',
            fontFamily: 'Georgia, serif',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          {label}
        </span>
      </div>
    );
  };

  return (
    <div
      data-radial-menu="true"
      onClick={(e) => e.stopPropagation()}
      style={{
        position: 'fixed',
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
        width: 180,
        height: 180,
        zIndex: 1200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        width="180"
        height="180"
        viewBox="0 0 320 320"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.85))' }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff6c2" />
            <stop offset="30%" stopColor="#e8c547" />
            <stop offset="65%" stopColor="#9a7318" />
            <stop offset="100%" stopColor="#4a3508" />
          </linearGradient>
        </defs>

        <circle cx="160" cy="160" r="148" fill="rgba(18,12,6,0.78)" stroke={`url(#${gradId})`} strokeWidth="10" />
        <circle cx="160" cy="160" r="134" fill="none" stroke="#6b4f14" strokeWidth="3" strokeDasharray="6 6" />

        <g fill="none" stroke={`url(#${gradId})`} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M160 8 C 200 2, 224 26, 210 48 C 198 66, 170 54, 178 34" />
          <path d="M312 160 C 318 200, 294 224, 272 210 C 254 198, 266 170, 286 178" />
          <path d="M160 312 C 120 318, 96 294, 110 272 C 122 254, 150 266, 142 286" />
          <path d="M8 160 C 2 120, 26 96, 48 110 C 66 122, 54 150, 34 142" />

          <path d="M252 36 C 280 48, 292 78, 276 96 C 264 110, 244 94, 254 78" />
          <path d="M284 252 C 272 280, 242 292, 224 276 C 210 264, 226 244, 242 254" />
          <path d="M68 284 C 40 272, 28 242, 44 224 C 56 210, 76 226, 66 242" />
          <path d="M36 68 C 48 40, 78 28, 96 44 C 110 56, 94 76, 78 66" />
        </g>

        <g fill={`url(#${gradId})`}>
          <circle cx="160" cy="14" r="9" />
          <circle cx="306" cy="160" r="9" />
          <circle cx="160" cy="306" r="9" />
          <circle cx="14" cy="160" r="9" />
        </g>
      </svg>

      <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', zIndex: 3 }}>
        {roundBtn(iconEnter, 'Войти', onEnter, { size: 52, title: 'Войти в здание' })}
      </div>

      {!hideUpgrade && (
        <div style={{ position: 'absolute', left: '50%', top: 4, transform: 'translateX(-50%)', zIndex: 3 }}>
          {roundBtn(iconUpgrade, 'Улучшить', onUpgrade, { size: 40, title: 'Улучшить здание' })}
        </div>
      )}

      {!isTownhall && (
        <div style={{ position: 'absolute', left: 6, bottom: 10, zIndex: 3 }}>
          {roundBtn(iconDemolish, 'Снести', onDemolish, { size: 40, danger: true, title: 'Снести здание' })}
        </div>
      )}

      <div style={{ position: 'absolute', right: 6, bottom: 10, zIndex: 3 }}>
        {roundBtn(iconClose, 'Закрыть', onClose, { size: 40, title: 'Закрыть меню' })}
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: -22,
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(20,14,8,0.92)',
          border: '2px solid #c9a227',
          borderRadius: 8,
          padding: '2px 10px',
          color: '#ffe07a',
          fontFamily: 'Georgia, serif',
          fontWeight: 700,
          fontSize: 10,
          whiteSpace: 'nowrap',
          textShadow: '0 1px 2px #000',
          zIndex: 4,
        }}
      >
        {BUILDING_NAMES[type].name} · ур. {level}
      </div>
    </div>
  );
}
export function ArmyBar({ army }: { army: Army[] }) {
    const [notice, setNotice] = useState<string | null>(null);
  
  const getCount = (type: string) => {
    const row = army?.find(a => (a.unit_type as string) === type);
    return row ? row.count : 0;
  };

  const slots: { key: string; name: string; type: string; icon: React.ReactNode }[] = [
    {
      key: 'servants',
      name: 'Служитель',
      type: 'servants',
      icon: (
        <svg width="36" height="36" viewBox="0 0 64 64">
          <circle cx="32" cy="18" r="9" fill="#d8c8a8" stroke="#e8c547" strokeWidth="2.5" />
          <path d="M18 54 L22 30 L42 30 L46 54 Z" fill="#6a4a2b" stroke="#e8c547" strokeWidth="2.5" />
          <line x1="26" y1="36" x2="38" y2="36" stroke="#ffe07a" strokeWidth="2" />
        </svg>
      ),
    },
    {
      key: 'warrior',
      name: 'Пехота',
      type: 'warrior',
      icon: (
        <svg width="36" height="36" viewBox="0 0 64 64">
          <path d="M32 8 L52 16 L52 34 C52 46 42 54 32 58 C22 54 12 46 12 34 L12 16 Z" fill="#3b6ea5" stroke="#e8c547" strokeWidth="3" />
          <path d="M32 16 L32 50 M20 28 L44 28" stroke="#e8c547" strokeWidth="4" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      key: 'cavalry',
      name: 'Всадник',
      type: 'cavalry',
      icon: (
        <svg width="36" height="36" viewBox="0 0 64 64">
          <path d="M16 48 L20 26 L30 18 L42 18 L50 28 L46 48 L38 48 L36 36 L26 36 L24 48 Z" fill="#8a5a2b" stroke="#e8c547" strokeWidth="2.5" />
          <circle cx="42" cy="25" r="2.5" fill="#ffe07a" />
        </svg>
      ),
    },
    {
      key: 'sky',
      name: 'Летающий',
      type: 'sky',
      icon: (
        <svg width="36" height="36" viewBox="0 0 64 64">
          <path d="M8 34 C20 18 44 18 56 34 C44 30 40 42 32 48 C24 42 20 30 8 34 Z" fill="#e8c547" stroke="#fff6c2" strokeWidth="2.5" />
          <circle cx="32" cy="30" r="4" fill="#1a1410" />
        </svg>
      ),
    },
    {
      key: 'archer',
      name: 'Стрелок',
      type: 'archer',
      icon: (
        <svg width="36" height="36" viewBox="0 0 64 64">
          <path d="M18 12 C42 12 48 28 48 32 C48 36 42 52 18 52" fill="none" stroke="#c98a2b" strokeWidth="5" strokeLinecap="round" />
          <line x1="18" y1="12" x2="18" y2="52" stroke="#d8c8a8" strokeWidth="2" />
          <line x1="16" y1="32" x2="50" y2="32" stroke="#7dff8a" strokeWidth="3" />
          <polygon points="52,32 44,28 44,36" fill="#e8c547" />
        </svg>
      ),
    },
    {
      key: 'monk',
      name: 'Монах',
      type: 'monk',
      icon: (
        <svg width="36" height="36" viewBox="0 0 64 64">
          <path d="M32 10 L44 26 L48 54 L16 54 L20 26 Z" fill="#4a3a6a" stroke="#e8c547" strokeWidth="2.5" />
          <circle cx="32" cy="18" r="6" fill="#d8c8a8" />
          <line x1="32" y1="26" x2="32" y2="54" stroke="#ffe07a" strokeWidth="2" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <div
        style={{
          position: 'fixed',
          bottom: 84,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 290,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          padding: '6px 10px',
          background: 'linear-gradient(180deg, #3a2414 0%, #1a0e06 100%)',
          border: '2px solid #c9a227',
          borderRadius: 14,
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 6px 20px rgba(0,0,0,0.75)',
          fontFamily: 'Georgia, serif',
        }}
      >
        <button
          onClick={() => setNotice('Герой — раздел скоро появится в игре.')}
          title="Герой"
          style={{
            width: 66,
            height: 66,
            borderRadius: 8,
            border: '2px solid #e8c547',
            background: 'radial-gradient(circle at 50% 35%, #3a4250, #141820 80%)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 0,
            boxShadow: 'inset 0 0 12px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.6)',
          }}
        >
          <svg width="48" height="48" viewBox="0 0 64 64">
            <path d="M32 6 L54 15 L54 35 C54 48 43 56 32 60 C21 56 10 48 10 35 L10 15 Z" fill="#2a3038" stroke="#d8d8d8" strokeWidth="3" />
            <path d="M24 22 L32 16 L40 22 L38 28 L32 25 L26 28 Z" fill="#e8c547" />
            <path d="M32 26 C38 26 42 32 38 38 C36 42 28 42 26 38 C22 32 26 26 32 26 Z" fill="#c8c8c8" />
          </svg>
        </button>

        {slots.map((s) => {
          const cnt = getCount(s.type);
          const hasTroops = cnt > 0;
          return (
            <button
              key={s.key}
              onClick={() => setNotice(`${s.name}: ${cnt} чел.`)}
              title={`${s.name} (${cnt})`}
              style={{
                position: 'relative',
                width: 50,
                height: 66,
                borderRadius: 8,
                border: '2px solid #c9a227',
                background: hasTroops
                  ? 'linear-gradient(180deg, #2c3a4a, #141a22)'
                  : 'linear-gradient(180deg, #221a12, #120c08)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
                boxShadow: 'inset 0 0 8px rgba(0,0,0,0.75)',
              }}
            >
              {s.icon}
              {hasTroops && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: 2,
                    right: 3,
                    fontSize: 11,
                    fontWeight: 800,
                    color: '#fff',
                    textShadow: '0 1px 3px #000, 0 0 4px #000',
                    lineHeight: 1,
                  }}
                >
                  {cnt}
                </span>
              )}
            </button>
          );
        })}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginLeft: 2 }}>
          <button
            onClick={() => setNotice('Убежище — раздел скоро появится в игре.')}
            title="Убежище"
            style={{
              width: 28,
              height: 30,
              borderRadius: 6,
              border: '1.5px solid #c9a227',
              background: 'linear-gradient(180deg, #4a2a1a, #1e0e06)',
              color: '#ffe07a',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              padding: 0,
            }}
          >
            🛡
          </button>
          <button
            onClick={() => setNotice('Подмога — раздел скоро появится в игре.')}
            title="Подмога"
            style={{
              width: 28,
              height: 30,
              borderRadius: 6,
              border: '1.5px solid #c9a227',
              background: 'linear-gradient(180deg, #4a2a1a, #1e0e06)',
              color: '#ffe07a',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 13,
              padding: 0,
            }}
          >
            🤝
          </button>
        </div>
      </div>

      {notice && createPortal(
        <div
          onClick={() => setNotice(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 999999,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(360px, 92vw)',
              background: 'linear-gradient(180deg, rgba(30,22,14,0.98), rgba(14,10,6,0.99))',
              border: '2px solid #c9a227',
              borderRadius: 12,
              padding: '16px 18px',
              color: '#f0e6d2',
              fontFamily: 'Georgia, serif',
              textAlign: 'center',
              boxShadow: '0 12px 40px rgba(0,0,0,0.9)',
              display: 'flex', flexDirection: 'column', gap: 12,
            }}
          >
            <div style={{ fontSize: 15, color: '#ffe07a', fontWeight: 700 }}>Армия</div>
            <div style={{ fontSize: 13, color: '#d8c8a8' }}>{notice}</div>
            <button
              onClick={() => setNotice(null)}
              style={{
                alignSelf: 'center',
                padding: '7px 26px',
                background: 'linear-gradient(180deg, #f5d76e, #b8860b)',
                color: '#1a1410',
                border: '1px solid #c9a227',
                borderRadius: 8,
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              ОК
            </button>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

type HotspotKey =
  | 'hero'
  | 'servants' | 'warrior' | 'cavalry' | 'sky' | 'archer' | 'monk'
  | 'shelter' | 'help'
  | 'grid' | 'cup' | 'mail' | 'scroll' | 'shop' | 'flask' | 'map' | 'gear' | 'exit';

type HotspotBox = { left: number; top: number; width: number; height: number };

const DEFAULT_HOTSPOTS: Record<HotspotKey, HotspotBox> = {
  hero:     { left: 7.6,  top: 9.8,  width: 14.4, height: 29.3 },
  servants: { left: 23.2, top: 11.1, width: 9.1,  height: 27 },
  warrior:  { left: 33.4, top: 11.1, width: 9.1,  height: 27 },
  cavalry:  { left: 43.7, top: 11.1, width: 9.2,  height: 27 },
  sky:      { left: 54.1, top: 11.1, width: 9.2,  height: 27 },
  archer:   { left: 64.5, top: 11.1, width: 9.3,  height: 27 },
  monk:     { left: 75.0, top: 11.1, width: 8.3,  height: 27 },
  shelter:  { left: 84.2, top: 12.4, width: 4.8,  height: 10.3 },
  help:     { left: 84.2, top: 27.3, width: 4.8,  height: 10.3 },
  grid:     { left: 14.0, top: 60,   width: 6.2,  height: 26 },
  cup:      { left: 22.2, top: 60,   width: 6.2,  height: 26 },
  mail:     { left: 30.4, top: 60,   width: 6.2,  height: 26 },
  scroll:   { left: 38.6, top: 60,   width: 6.2,  height: 26 },
  shop:     { left: 46.8, top: 60,   width: 6.2,  height: 26 },
  flask:    { left: 55.0, top: 60,   width: 6.2,  height: 26 },
  map:      { left: 63.2, top: 60,   width: 6.2,  height: 26 },
  gear:     { left: 71.4, top: 60,   width: 6.2,  height: 26 },
  exit:     { left: 79.6, top: 60,   width: 6.2,  height: 26 },
};

const HOTSPOT_LABELS: Record<HotspotKey, string> = {
  hero: 'Герой',
  servants: 'Служитель',
  warrior: 'Пехота',
  cavalry: 'Всадник',
  sky: 'Летающий',
  archer: 'Стрелок',
  monk: 'Монах',
  shelter: 'Убежище',
  help: 'Подмога',
  grid: 'Редактор сетки',
  cup: 'Рейтинг',
  mail: 'Сообщения',
  scroll: 'Миссии',
  shop: 'Магазин',
  flask: 'Наука',
  map: 'Карта',
  gear: 'Редакторы',
  exit: 'Выход',
};

// Заводские размеры нижнего блока (пользователь может менять их в редакторе «Размер панелей»)
const PANEL_TOP_DEFAULT = 0.65;  // полка с юнитами
const PANEL_BOTTOM_DEFAULT = 0.5; // нижняя планка

type PanelSizes = { topX: number; topY: number; botX: number; botY: number };

function loadPanelSizes(): PanelSizes {
  const num = (v: any, d: number) =>
    typeof v === 'number' && isFinite(v) && v >= 0.2 && v <= 2 ? v : d;
  try {
    const raw = localStorage.getItem('panelSizes_v1');
    if (raw) {
      const p = JSON.parse(raw);
      return {
        topX: num(p.topX, PANEL_TOP_DEFAULT),
        topY: num(p.topY, PANEL_TOP_DEFAULT),
        botX: num(p.botX, PANEL_BOTTOM_DEFAULT),
        botY: num(p.botY, PANEL_BOTTOM_DEFAULT),
      };
    }
  } catch {}
  return {
    topX: PANEL_TOP_DEFAULT,
    topY: PANEL_TOP_DEFAULT,
    botX: PANEL_BOTTOM_DEFAULT,
    botY: PANEL_BOTTOM_DEFAULT,
  };
}

function GraphicBottomPanel({
  army, view, setView, isAdmin, onLogout,
  thEditorMode, setThEditorMode,
  gridEditorMode, setGridEditorMode,
  tileMode, setTileMode,
  wallEditorMode, setWallEditorMode,
  now, selectedRegion, setSelectedRegion, ownRegion,
  shelterOpen, setShelterOpen, token, refreshAll,
}: any) {
  const [notice, setNotice] = useState<string | null>(null);
    const [editorsOpen, setEditorsOpen] = useState(false);
  const [unitHover, setUnitHover] = useState<{ type: UnitKey; x: number; y: number } | null>(null);
  useEffect(() => {
    if (!unitHover) return;
    const onMove = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t || !t.closest(`[data-hotspot="${unitHover.type}"]`)) {
        setUnitHover(null);
      }
    };
    const onDown = () => setUnitHover(null);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [unitHover]);

  const [panelEditMode, setPanelEditMode] = useState(false);
  const [panelSizes, setPanelSizes] = useState<PanelSizes>(loadPanelSizes);
  useEffect(() => {
    try { localStorage.setItem('panelSizes_v1', JSON.stringify(panelSizes)); } catch {}
  }, [panelSizes]);
  const [panelSizeEditor, setPanelSizeEditor] = useState(false);
  const [panelSelected, setPanelSelected] = useState<HotspotKey | null>(null);
  const [panelShowSettings, setPanelShowSettings] = useState(false);
  const [panelHotspots, setPanelHotspots] = useState<Record<HotspotKey, HotspotBox>>(() => {
    try {
      const raw = localStorage.getItem('panelHotspotsEdit_v3');
      if (raw) {
        const parsed = JSON.parse(raw);
        return { ...DEFAULT_HOTSPOTS, ...parsed };
      }
    } catch {}
    return DEFAULT_HOTSPOTS;
  });
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [panelDrag, setPanelDrag] = useState<{ key: HotspotKey; startX: number; startY: number; origLeft: number; origTop: number } | null>(null);

  const [shelterStep, setShelterStep] = useState<number | 'all'>(1000);
    const [shelterBusy] = useState<string | null>(null);
  
  const [shelterErr, setShelterErr] = useState('');
  const shelterSteps: (number | 'all')[] = [1, 10, 100, 1000, 10000, 100000, 'all'];
  const nextShelterStep = () => {
    const idx = shelterSteps.indexOf(shelterStep);
    setShelterStep(shelterSteps[(idx + 1) % shelterSteps.length]);
  };

  useEffect(() => {
    try { localStorage.setItem('panelHotspotsEdit_v3', JSON.stringify(panelHotspots)); } catch {}
  }, [panelHotspots]);

  useEffect(() => {
    if (!panelDrag) return;
    const onMove = (e: MouseEvent) => {
      const el = panelRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dxPct = ((e.clientX - panelDrag.startX) / rect.width) * 100 / panelSizes.topX;
      const dyPct = ((e.clientY - panelDrag.startY) / rect.height) * 100 / panelSizes.topY;
      setPanelHotspots(prev => ({
        ...prev,
        [panelDrag.key]: {
          ...prev[panelDrag.key],
          left: Math.round((panelDrag.origLeft + dxPct) * 10) / 10,
          top: Math.round((panelDrag.origTop + dyPct) * 10) / 10,
        },
      }));
    };
    const onUp = () => setPanelDrag(null);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [panelDrag]);

      const [armyOverride, setArmyOverride] = useState<Record<string, { count: number; shelter_count: number }>>({});
  const [armyPending, setArmyPending] = useState(0);
  const armyPendingRef = useRef(0);

  useEffect(() => {
    armyPendingRef.current = armyPending;
  }, [armyPending]);

  useEffect(() => {
    if (armyPending === 0 && Object.keys(armyOverride).length > 0) {
      refreshAll().then(() => {
        if (armyPendingRef.current === 0) {
          setArmyOverride({});
        }
      });
    }
  }, [armyPending]);
  const getRow = (type: string) => army?.find((a: any) => (a.unit_type as string) === type);
  const getCount = (type: string) => {
    if (armyOverride[type]) return armyOverride[type].count;
    const r = getRow(type); return r ? r.count : 0;
  };
  const getShelter = (type: string) => {
    if (armyOverride[type]) return armyOverride[type].shelter_count;
    const r = getRow(type); return r ? (r.shelter_count || 0) : 0;
  };
      const moveShelter = async (unitType: UnitKey, direction: 'to_shelter' | 'to_city') => {
    if (!token) return;
    const available = direction === 'to_shelter' ? getCount(unitType) : getShelter(unitType);
    if (available <= 0) return;
    const amt = shelterStep === 'all' ? available : Math.min(Number(shelterStep), available);
    if (amt <= 0) return;

    const curCount = getCount(unitType);
    const curShelter = getShelter(unitType);
    setArmyOverride(prev => ({
      ...prev,
      [unitType]: {
        count: direction === 'to_shelter' ? curCount - amt : curCount + amt,
        shelter_count: direction === 'to_shelter' ? curShelter + amt : curShelter - amt,
      },
    }));

    setShelterErr('');
    setArmyPending(p => p + 1);
    try {
      await api('/api/shelter/move', 'POST', { unitType, amount: amt, direction }, token);
    } catch (e: any) {
      setShelterErr(e.message || 'Ошибка');
      setArmyOverride(prev => {
        const c = { ...prev };
        delete c[unitType];
        return c;
      });
    }
    setArmyPending(p => Math.max(0, p - 1));
  };

      const moveShelterAll = async (direction: 'to_shelter' | 'to_city') => {
    if (!token) return;
    const toMove: { type: UnitKey; amount: number }[] = [];
    const deltas: Record<string, { count: number; shelter_count: number }> = {};
    for (const u of unitSlots) {
      const available = direction === 'to_shelter' ? getCount(u.type) : getShelter(u.type);
      if (available > 0) {
        const curCount = getCount(u.type);
        const curShelter = getShelter(u.type);
        toMove.push({ type: u.type, amount: available });
        deltas[u.type] = {
          count: direction === 'to_shelter' ? curCount - available : curCount + available,
          shelter_count: direction === 'to_shelter' ? curShelter + available : curShelter - available,
        };
      }
    }
    if (toMove.length === 0) return;

    setArmyOverride(prev => ({ ...prev, ...deltas }));

    setShelterErr('');
    setArmyPending(p => p + 1);
    try {
      for (const tm of toMove) {
        await api('/api/shelter/move', 'POST', { unitType: tm.type, amount: tm.amount, direction }, token);
      }
    } catch (e: any) {
      setShelterErr(e.message || 'Ошибка');
      setArmyOverride(prev => {
        const c = { ...prev };
        for (const u of unitSlots) delete c[u.type];
        return c;
      });
    }
    setArmyPending(p => Math.max(0, p - 1));
  };

    const Hotspot = ({ hkey, onClick, title, children, active, onMouseEnter, onMouseLeave }: any) => {
    const [hov, setHov] = useState(false);
    if (view === 'map' && ['hero', 'servants', 'warrior', 'cavalry', 'sky', 'archer', 'monk', 'shelter', 'help'].includes(hkey)) return null;
    const box = panelHotspots[hkey as HotspotKey] || { left: 0, top: 0, width: 0, height: 0 };
    const isSelected = panelEditMode && panelSelected === hkey;
    return (
      <button
        data-hotspot={hkey}
        onClick={(e) => {
          if (panelEditMode) { e.stopPropagation(); return; }
          onClick && onClick();
        }}
        onMouseDown={(e) => {
          if (!panelEditMode) return;
          e.preventDefault();
          e.stopPropagation();
          setPanelSelected(hkey);
          setPanelDrag({ key: hkey, startX: e.clientX, startY: e.clientY, origLeft: box.left, origTop: box.top });
        }}
               onMouseEnter={(e) => { setHov(true); onMouseEnter && onMouseEnter(e); }}
        onMouseLeave={(e) => { setHov(false); onMouseLeave && onMouseLeave(e); }}
        title={title}
        style={{
          position: 'absolute',
          pointerEvents: 'auto',
          left: `${box.left}%`,
          top: `${box.top}%`,
          width: `${box.width}%`,
          height: `${box.height}%`,
          backgroundColor: panelEditMode
            ? (isSelected ? 'rgba(255,140,60,0.35)' : 'rgba(255,224,122,0.15)')
            : (hov ? 'rgba(255,224,122,0.18)' : 'transparent'),
          border: panelEditMode
            ? (isSelected ? '2px solid #ff9a3c' : '1.5px dashed rgba(255,224,122,0.85)')
            : (hov ? '1.5px solid rgba(255,224,122,0.75)' : '1px solid transparent'),
          borderRadius: 6,
          cursor: panelEditMode ? (panelDrag?.key === hkey ? 'grabbing' : 'grab') : 'pointer',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          padding: 0,
          boxShadow: active && !panelEditMode ? 'inset 0 0 16px rgba(126,200,227,0.65)' : 'none',
          transition: panelEditMode ? 'none' : 'background 0.15s ease, border-color 0.15s ease',
          zIndex: panelEditMode ? (isSelected ? 50 : 40) : 2,
        }}
      >
        {panelEditMode && (
          <span style={{
            position: 'absolute',
            top: '-18px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: isSelected ? '#ff9a3c' : 'rgba(20,14,8,0.95)',
            color: isSelected ? '#1a1410' : '#ffe07a',
            border: '1px solid #c9a227',
            borderRadius: 4,
            padding: '1px 5px',
            fontSize: 10,
            fontWeight: 700,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            zIndex: 100,
          }}>
            {title}
          </span>
        )}
        {children}
      </button>
    );
  };

   const unitSlots: { hkey: HotspotKey; name: string; type: UnitKey; img: string }[] = [
    { hkey: 'servants', name: 'Служитель', type: 'servants', img: unitServantsImg },
    { hkey: 'warrior',  name: 'Пехота',    type: 'warrior',  img: unitWarriorImg },
    { hkey: 'cavalry',  name: 'Всадник',   type: 'cavalry',  img: unitCavalryImg },
    { hkey: 'sky',      name: 'Летающий',  type: 'sky',      img: unitSkyImg },
    { hkey: 'archer',   name: 'Стрелок',   type: 'archer',   img: unitArcherImg },
    { hkey: 'monk',     name: 'Монах',     type: 'monk',     img: unitMonkImg },
  ];

  const smallBtn: React.CSSProperties = {
    padding: '5px 10px',
    background: '#3a2a18',
    color: '#ffe07a',
    border: '1px solid #c9a227',
    borderRadius: 6,
    fontFamily: 'Georgia, serif',
    fontWeight: 700,
    fontSize: 12,
    cursor: 'pointer',
    minWidth: 34,
  };

  const adjustSelected = (dl: number, dt: number, dw: number, dh: number) => {
    if (!panelSelected) return;
    setPanelHotspots(prev => ({
      ...prev,
      [panelSelected]: {
        left: Math.round((prev[panelSelected].left + dl) * 10) / 10,
        top: Math.round((prev[panelSelected].top + dt) * 10) / 10,
        width: Math.round((prev[panelSelected].width + dw) * 10) / 10,
        height: Math.round((prev[panelSelected].height + dh) * 10) / 10,
      },
    }));
  };

  const heroBox = panelHotspots.hero;
  const heroBgSizeX = 10000 / heroBox.width;
  const heroBgSizeY = 10000 / heroBox.height;
  const heroBgPosX = (heroBox.left / (100 - heroBox.width)) * 100;
  const heroBgPosY = (heroBox.top / (100 - heroBox.height)) * 100;

  return (
    <>
            {unitHover && createPortal(
        <div style={{
          position: 'fixed',
          left: unitHover.x,
          top: unitHover.y,
          transform: 'translate(-50%, -100%)',
          zIndex: 999999,
          background: 'rgba(18,14,10,0.97)',
          border: '2px solid #c9a227',
          borderRadius: 8,
          padding: '8px 12px',
          color: '#f0e6d2',
          fontFamily: 'Georgia, serif',
          fontSize: 12,
          pointerEvents: 'none',
          boxShadow: '0 6px 16px rgba(0,0,0,0.9)',
          minWidth: 130,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <img src={UNIT_ICONS[unitHover.type]} alt="" draggable={false} style={{ width: 24, height: 24, objectFit: 'contain' }} />
            <span style={{ fontWeight: 700, color: '#ffe07a', fontSize: 14 }}>{UNIT_NAMES[unitHover.type].name}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
            <img src={icoAttack} alt="" draggable={false} style={{ width: 16, height: 16, objectFit: 'contain' }} />
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{UNIT_STATS[unitHover.type].attack}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
            <img src={icoDefense} alt="" draggable={false} style={{ width: 16, height: 16, objectFit: 'contain' }} />
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{UNIT_STATS[unitHover.type].defense}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <img src={icoHealth} alt="" draggable={false} style={{ width: 16, height: 16, objectFit: 'contain' }} />
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{UNIT_STATS[unitHover.type].health}</span>
          </div>

                    {(() => {
            const info = UNIT_TARGETS[unitHover.type];
            if (info.note) {
              return (
                <div style={{ borderTop: '1px solid #5c4522', paddingTop: 6, fontSize: 11, color: '#d8c8a8', lineHeight: 1.35 }}>
                  {info.note}
                </div>
              );
            }
            return (
              <div style={{ borderTop: '1px solid #5c4522', paddingTop: 6, display: 'flex', flexDirection: 'column', gap: 4 }}>
                {info.beats.length > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <img src={UNIT_ICONS[unitHover.type]} alt="" draggable={false} style={{ width: 22, height: 22, objectFit: 'contain' }} />
                    <img src={swordRightImg} alt="" draggable={false} style={{ width: 20, height: 20, objectFit: 'contain' }} />
                    {info.beats.map(t => (
                      <img key={t} src={UNIT_ICONS[t]} alt="" draggable={false} style={{ width: 22, height: 22, objectFit: 'contain' }} />
                    ))}
                  </div>
                )}
                {info.beatenBy.length > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <img src={UNIT_ICONS[unitHover.type]} alt="" draggable={false} style={{ width: 22, height: 22, objectFit: 'contain' }} />
                    <img src={swordLeftImg} alt="" draggable={false} style={{ width: 20, height: 20, objectFit: 'contain' }} />
                    {info.beatenBy.map(t => (
                      <img key={t} src={UNIT_ICONS[t]} alt="" draggable={false} style={{ width: 22, height: 22, objectFit: 'contain' }} />
                    ))}
                  </div>
                )}
              </div>
            );
          })()}
        </div>,
        document.body
      )}

      {/* Кнопка Админ в рамке */}
      {isAdmin && (
        <button
          onClick={() => setView('admin')}
          title="Панель администратора"
          style={{
            position: 'fixed',
            left: 12,
            bottom: 2,
            width: 'clamp(52px, 4.5vw, 66px)',
            height: 'clamp(52px, 4.5vw, 66px)',
            backgroundImage: `url(${frameAdminImg})`,
            backgroundSize: '100% 100%',
            backgroundRepeat: 'no-repeat',
            backgroundColor: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            zIndex: 325,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            filter: view === 'admin' ? 'drop-shadow(0 0 10px #ffe07a)' : 'drop-shadow(0 3px 6px rgba(0,0,0,0.8))',
          }}
        >
          <img
            src={iconBtnAdmin}
            alt="Админ"
            draggable={false}
            style={{
              width: '52%',
              height: '52%',
              objectFit: 'contain',
              pointerEvents: 'none',
              marginTop: '5%',
              filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.9))',
            }}
          />
        </button>
      )}

            {/* Кнопка полного экрана в правом нижнем углу */}
      <button
        onClick={() => {
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen?.().catch(() => {});
          } else {
            document.exitFullscreen?.().catch(() => {});
          }
        }}
        title="Полный экран"
        style={{
          position: 'fixed',
          right: 12,
          bottom: 2,
          width: 'clamp(52px, 4.5vw, 66px)',
          height: 'clamp(52px, 4.5vw, 66px)',
          backgroundImage: `url(${frameFullscreenImg})`,
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
          backgroundColor: 'transparent',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          zIndex: 325,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.8))',
        }}
      >
        <img
          src={iconFullscreenImg}
          alt="Полный экран"
          draggable={false}
          style={{
            width: '56%',
            height: '56%',
            objectFit: 'contain',
            pointerEvents: 'none',
            marginTop: '6%',
          }}
        />
      </button>

      {/* Часы в рамке */}
      <div
        title="Время сервера"
        style={{
          position: 'fixed',
          left: isAdmin ? 'clamp(72px, 5.6vw, 88px)' : 12,
          bottom: 4,
          width: 'clamp(170px, 14vw, 230px)',
          aspectRatio: '2048 / 468',
          backgroundImage: `url(${frameClockImg})`,
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 325,
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            color: '#fff6cc',
            fontFamily: 'Georgia, serif',
            fontWeight: 800,
            fontSize: 'clamp(12px, 1.05vw, 15px)',
            textShadow: '0 2px 4px rgba(0,0,0,0.95)',
            letterSpacing: '0.03em',
            marginTop: '-2%',
          }}
        >
          {formatClock(now)}
        </span>
      </div>

      {/* Сама панель: нижняя планка (всегда) + верхняя доска с гнёздами (только в городе) */}
      <div
        ref={panelRef}
        style={{
          position: 'fixed',
          bottom: -8,
          left: '50%',
          transform: `translateX(-50%) scale(${panelSizes.topX}, ${panelSizes.topY})`,
          transformOrigin: 'bottom center',
          width: 'min(58vw, 820px)',
          aspectRatio: '1000 / 405',
          zIndex: 320,
          pointerEvents: 'none',
          fontFamily: 'Georgia, serif',
        }}
      >
        {/* Верхняя доска с гнёздами — только в городе, на карте исчезает мгновенно */}
        {view !== 'map' && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '51.5%',
              backgroundImage: `url(${panelTopImg})`,
              backgroundSize: '100% 100%',
              backgroundRepeat: 'no-repeat',
              filter: 'drop-shadow(0 6px 18px rgba(0,0,0,0.85))',
              pointerEvents: 'none',
            }}
          />
        )}
        {/* Нижняя планка — видна всегда; сжимается отдельно, полка с юнитами не трогается */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '53.5%',
            transform: `scale(${panelSizes.botX}, ${panelSizes.botY})`,
            transformOrigin: 'bottom center',
            backgroundImage: `url(${panelBottomImg})`,
            backgroundSize: '100% 100%',
            backgroundRepeat: 'no-repeat',
            filter: 'drop-shadow(0 6px 18px rgba(0,0,0,0.85))',
            pointerEvents: 'none',
          }}
        />
        {/* 1. Герой (Король) */}
        <Hotspot
          hkey="hero"
          title="Герой"
          onClick={() => setNotice('Герой — раздел скоро появится в игре.')}
        />

                {/* 2–7. Войска */}
        {unitSlots.map((u) => {
          const cnt = getCount(u.type);
          return (
            <Hotspot
              key={u.hkey}
              hkey={u.hkey}
              title={`${u.name} (${cnt})`}
              onClick={() => setNotice(`${u.name}: ${cnt} чел.`)}
              onMouseEnter={(e: any) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setUnitHover({ type: u.type, x: rect.left + rect.width / 2, y: rect.top - 8 });
              }}
              onMouseLeave={() => setUnitHover(null)}
            >
              {cnt > 0 && (
                <>
                  <img
                    src={u.img}
                    alt={u.name}
                    draggable={false}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      borderRadius: 4,
                      pointerEvents: 'none',
                      zIndex: 1,
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '4%',
                      left: 0,
                      right: 0,
                      textAlign: 'center',
                      fontSize: 'clamp(11px, 1.15vw, 18px)',
                      fontWeight: 900,
                      color: '#fff',
                      textShadow: '0 1px 3px #000, 0 0 5px #000, 1px 1px 0 #000, -1px -1px 0 #000',
                      lineHeight: 1,
                      pointerEvents: 'none',
                      zIndex: 2,
                    }}
                  >
                    {cnt}
                  </span>
                </>
              )}
            </Hotspot>
          );
        })}

        {/* 8. Домик — Убежище */}
        <Hotspot
          hkey="shelter"
          title="Убежище"
          onClick={() => setShelterOpen && setShelterOpen(!shelterOpen)}
        />

        {/* 9. Рукопожатие — Подмога */}
        <Hotspot
          hkey="help"
          title="Подмога"
          onClick={() => setNotice('Подмога — раздел скоро появится в игре.')}
        />

                {/* 10. Сетка — Редактор сетки (только админ) */}
        {isAdmin && (
          <Hotspot
            hkey="grid"
            title="Редактор сетки"
            active={gridEditorMode}
            onClick={() => {
              setGridEditorMode(!gridEditorMode);
              setThEditorMode(false);
              setTileMode(false);
            }}
          />
        )}

        {/* 11. Кубок — Рейтинг */}
        <Hotspot
          hkey="cup"
          title="Рейтинг и достижения"
          onClick={() => setNotice('Рейтинг и достижения — скоро.')}
        />

        {/* 12. Конверт — Сообщения */}
        <Hotspot
          hkey="mail"
          title="Сообщения"
          onClick={() => setNotice('Сообщения — скоро.')}
        />

        {/* 13. Свиток — Миссии */}
        <Hotspot
          hkey="scroll"
          title="Миссии"
          onClick={() => setNotice('Миссии — скоро.')}
        />

        {/* 14. Лавка — Магазин */}
        <Hotspot
          hkey="shop"
          title="Магазин"
          onClick={() => setNotice('Магазин — скоро.')}
        />

        {/* 15. Колба — Наука */}
        <Hotspot
          hkey="flask"
          title="Наука"
          onClick={() => setNotice('Наука — скоро.')}
        />

        {/* 16. Карта — Карта мира / В город */}
        <Hotspot
          hkey="map"
          title={view === 'map' ? 'В город' : 'Карта мира'}
          active={view === 'map'}
          onClick={() => setView(view === 'map' ? 'city' : 'map')}
        />

                {/* 17. Шестерёнка — Редакторы (только админ) */}
        {isAdmin && (
          <Hotspot
            hkey="gear"
            title="Редакторы / Настройки"
            active={thEditorMode || gridEditorMode || tileMode}
            onClick={() => setEditorsOpen(true)}
          />
        )}

        {/* 18. Выход */}
        <Hotspot
          hkey="exit"
          title="Выйти из игры"
          onClick={onLogout}
        />

        {/* Верхний ряд (убежище) — появляется над панелью */}
        {shelterOpen && view !== 'map' && (
          <div style={{
            position: 'absolute',
            bottom: '100%',
            left: 0,
            width: '100%',
            height: 180,
            pointerEvents: 'none',
          }}>
            {/* Кнопка шага */}
            <button
              onClick={nextShelterStep}
              title="Шаг перемещения"
              style={{
                position: 'absolute',
                left: '2%',
                bottom: 70,
                width: 64,
                height: 36,
                background: 'linear-gradient(180deg, #ffe98a, #c9972b)',
                color: '#1a1410',
                border: '2px solid #ffe9a0',
                borderRadius: 8,
                fontWeight: 800,
                fontSize: 13,
                cursor: 'pointer',
                fontFamily: 'Georgia, serif',
                pointerEvents: 'auto',
                boxShadow: '0 2px 6px rgba(0,0,0,0.7)',
              }}
            >
              {shelterStep === 'all' ? 'Все' : shelterStep}
            </button>

            {/* Герой (крупнее юнитов) */}
            <div style={{
              position: 'absolute',
              left: `${heroBox.left}%`,
              bottom: 70,
              width: `${heroBox.width}%`,
              height: 100,
              borderRadius: 8,
              border: '2px solid #dfe3e7',
              background: 'radial-gradient(circle at 50% 30%, #4a525c 0%, #1a1e24 75%, #0a0c0f 100%)',
              boxShadow: 'inset 0 0 0 1px #2a2e34, inset 0 0 12px rgba(0,0,0,0.9), 0 3px 8px rgba(0,0,0,0.75)',
              overflow: 'hidden',
              pointerEvents: 'auto',
            }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url(${panelMainGrayImg})`,
                backgroundSize: `${heroBgSizeX}% ${heroBgSizeY}%`,
                backgroundPosition: `${heroBgPosX}% ${heroBgPosY}%`,
                backgroundRepeat: 'no-repeat',
                pointerEvents: 'none',
              }} />
            </div>

            {/* Юниты (убежище) */}
            {unitSlots.map((u) => {
              const box = panelHotspots[u.hkey];
              const cnt = getShelter(u.type);
              return (
                <div key={u.hkey} style={{
                  position: 'absolute',
                  left: `${box.left}%`,
                  bottom: 70,
                  width: `${box.width}%`,
                  height: 80,
                  borderRadius: 8,
                  border: '2px solid #e6c35c',
                  background: 'linear-gradient(180deg, #16305a 0%, #081428 100%)',
                  boxShadow: 'inset 0 0 0 1px #6b4f14, inset 0 0 12px rgba(0,0,0,0.9), 0 3px 8px rgba(0,0,0,0.75)',
                  overflow: 'hidden',
                  pointerEvents: 'auto',
                }}>
                  <img src={u.img} alt={u.name} draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: cnt > 0 ? 1 : 0.4, filter: cnt > 0 ? 'none' : 'grayscale(1)' }} />
                  {cnt > 0 && (
                    <span style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 13, fontWeight: 900, color: '#fff', textShadow: '0 1px 3px #000, 0 0 5px #000, 1px 1px 0 #000, -1px -1px 0 #000', lineHeight: 1 }}>{cnt}</span>
                  )}
                </div>
              );
            })}

            {/* Стрелки под каждым юнитом */}
            {unitSlots.map((u) => {
              const box = panelHotspots[u.hkey];
              return (
                <div key={u.hkey} style={{
                  position: 'absolute',
                  left: `${box.left}%`,
                  bottom: 0,
                  width: `${box.width}%`,
                  height: 56,
                  display: 'flex',
                  gap: 4,
                  pointerEvents: 'auto',
                }}>
                                    <button
                    onClick={() => moveShelter(u.type, 'to_shelter')}
                    disabled={getCount(u.type) <= 0 || shelterBusy !== null}
                    title="Убрать в убежище"
                    style={{
                      flex: 1,
                      background: getCount(u.type) > 0 && shelterBusy === null
                        ? 'linear-gradient(180deg, #ffe98a 0%, #d8a62a 45%, #8a6400 100%)'
                        : 'linear-gradient(180deg, #2a2418 0%, #141008 100%)',
                      border: '2px solid #c9a227',
                      borderRadius: 8,
                      cursor: getCount(u.type) > 0 && shelterBusy === null ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 0,
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.45), 0 3px 8px rgba(0,0,0,0.75)',
                      opacity: getCount(u.type) > 0 && shelterBusy === null ? 1 : 0.4,
                    }}
                  >
                    <div style={{
                      width: 0,
                      height: 0,
                      borderLeft: '14px solid transparent',
                      borderRight: '14px solid transparent',
                      borderBottom: `22px solid ${getCount(u.type) > 0 && shelterBusy === null ? '#2a1a00' : '#5a4a2a'}`,
                    }} />
                  </button>
                  <button
                    onClick={() => moveShelter(u.type, 'to_city')}
                    disabled={getShelter(u.type) <= 0 || shelterBusy !== null}
                    title="Вернуть в город"
                    style={{
                      flex: 1,
                      background: getShelter(u.type) > 0 && shelterBusy === null
                        ? 'linear-gradient(180deg, #a8e0b0 0%, #4a8a5a 100%)'
                        : 'linear-gradient(180deg, #2a2418 0%, #141008 100%)',
                      border: '2px solid #c9a227',
                      borderRadius: 8,
                      cursor: getShelter(u.type) > 0 && shelterBusy === null ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 0,
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.45), 0 3px 8px rgba(0,0,0,0.75)',
                      opacity: getShelter(u.type) > 0 && shelterBusy === null ? 1 : 0.4,
                    }}
                  >
                    <div style={{
                      width: 0,
                      height: 0,
                      borderLeft: '14px solid transparent',
                      borderRight: '14px solid transparent',
                      borderTop: `22px solid ${getShelter(u.type) > 0 && shelterBusy === null ? '#1a3a1a' : '#5a4a2a'}`,
                    }} />
                  </button>
                </div>
              );
            })}

            {/* Кнопки "Все" справа */}
            <div style={{
              position: 'absolute',
              right: '2%',
              bottom: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              pointerEvents: 'auto',
            }}>
                            <button
                onClick={() => moveShelterAll('to_shelter')}
                disabled={shelterBusy !== null}
                title="Убрать всю армию в убежище"
                style={{
                  padding: '6px 10px',
                  background: 'linear-gradient(180deg, #ffe98a, #c9972b)',
                  color: '#1a1410',
                  border: '2px solid #ffe9a0',
                  borderRadius: 8,
                  fontWeight: 800,
                  fontSize: 12,
                  cursor: shelterBusy === null ? 'pointer' : 'not-allowed',
                  fontFamily: 'Georgia, serif',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.7)',
                }}
              >
                ▲ Все
              </button>
              <button
                onClick={() => moveShelterAll('to_city')}
                disabled={shelterBusy !== null}
                title="Вернуть всю армию в город"
                style={{
                  padding: '6px 10px',
                  background: 'linear-gradient(180deg, #a8e0b0, #4a8a5a)',
                  color: '#1a1410',
                  border: '2px solid #a8e0b0',
                  borderRadius: 8,
                  fontWeight: 800,
                  fontSize: 12,
                  cursor: shelterBusy === null ? 'pointer' : 'not-allowed',
                  fontFamily: 'Georgia, serif',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.7)',
                }}
              >
                ▼ Все
              </button>
            </div>

            {shelterErr && (
              <div style={{
                position: 'absolute',
                bottom: 60,
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'rgba(184,74,58,0.9)',
                border: '1px solid #ffb0a0',
                borderRadius: 6,
                padding: '4px 10px',
                fontSize: 12,
                color: '#fff',
                fontFamily: 'Georgia, serif',
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
              }}>
                {shelterErr}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Если открыта карта — кнопка возврата в город и мини-карта */}
      {view === 'map' && (
        <>
          <button
            onClick={() => setView('city')}
            style={{
              position: 'fixed',
              top: 54,
              left: 16,
              zIndex: 325,
              padding: '8px 16px',
              background: 'linear-gradient(180deg, #f5d76e, #b8860b)',
              color: '#1a1410',
              border: '2px solid #ffe9a0',
              borderRadius: 10,
              fontFamily: 'Georgia, serif',
              fontWeight: 800,
              fontSize: 14,
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(0,0,0,0.7)',
            }}
          >
            🏰 В город
          </button>

          <div
            style={{
              position: 'fixed',
              left: 16,
              bottom: 270,
              zIndex: 320,
              background: 'rgba(20,14,8,0.9)',
              border: '2px solid #c9a227',
              borderRadius: 10,
              padding: 8,
              boxShadow: '0 6px 18px rgba(0,0,0,0.8)',
            }}
          >
            <MiniMap
              selectedRegion={selectedRegion}
              ownRegion={ownRegion}
              onPick={(idx: number) => setSelectedRegion(idx)}
              cellSize={26}
            />
          </div>
        </>
      )}

      {/* Меню редакторов */}
      {editorsOpen && createPortal(
        <div
          onClick={() => setEditorsOpen(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 999999,
            background: 'rgba(0,0,0,0.72)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(340px, 92vw)',
              background: 'linear-gradient(180deg, rgba(30,22,14,0.98), rgba(14,10,6,0.99))',
              border: '2px solid #c9a227',
              borderRadius: 12,
              padding: '16px 18px',
              color: '#f0e6d2',
              fontFamily: 'Georgia, serif',
              display: 'flex', flexDirection: 'column', gap: 10,
              boxShadow: '0 12px 40px rgba(0,0,0,0.9)',
            }}
          >
            <div style={{ fontSize: 16, color: '#ffe07a', fontWeight: 700, textAlign: 'center', borderBottom: '1px solid #4a3a26', paddingBottom: 8 }}>
              ⚙ Редакторы и настройки
            </div>

            <button
              onClick={() => {
                setThEditorMode(!thEditorMode);
                setGridEditorMode(false);
                setTileMode(false);
                setEditorsOpen(false);
              }}
              style={{
                padding: '10px 14px',
                background: thEditorMode ? 'linear-gradient(180deg, #ffe08a, #c9972b)' : '#2a1d10',
                color: thEditorMode ? '#1a1410' : '#ffe07a',
                border: '1px solid #c9a227',
                borderRadius: 8,
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                fontSize: 14,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              🏰 Редактор ратуши {thEditorMode ? '✓' : ''}
            </button>

            <button
              onClick={() => {
                setGridEditorMode(!gridEditorMode);
                setThEditorMode(false);
                setTileMode(false);
                setEditorsOpen(false);
              }}
              style={{
                padding: '10px 14px',
                background: gridEditorMode ? 'linear-gradient(180deg, #ffe08a, #c9972b)' : '#2a1d10',
                color: gridEditorMode ? '#1a1410' : '#ffe07a',
                border: '1px solid #c9a227',
                borderRadius: 8,
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                fontSize: 14,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              ▦ Редактор сетки {gridEditorMode ? '✓' : ''}
            </button>

                        <button
              onClick={() => {
                setTileMode(!tileMode);
                setThEditorMode(false);
                setGridEditorMode(false);
                setWallEditorMode(false);
                setEditorsOpen(false);
              }}
              style={{
                padding: '10px 14px',
                background: tileMode ? 'linear-gradient(180deg, #ffe08a, #c9972b)' : '#2a1d10',
                color: tileMode ? '#1a1410' : '#ffe07a',
                border: '1px solid #c9a227',
                borderRadius: 8,
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                fontSize: 14,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              ⬡ Разметка плитки {tileMode ? '✓' : ''}
            </button>

            <button
              onClick={() => {
                setWallEditorMode(!wallEditorMode);
                setThEditorMode(false);
                setGridEditorMode(false);
                setTileMode(false);
                setEditorsOpen(false);
              }}
              style={{
                padding: '10px 14px',
                background: wallEditorMode ? 'linear-gradient(180deg, #ffe08a, #c9972b)' : '#2a1d10',
                color: wallEditorMode ? '#1a1410' : '#ffe07a',
                border: '1px solid #c9a227',
                borderRadius: 8,
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                fontSize: 14,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              🧱 Редактор стен {wallEditorMode ? '✓' : ''}
            </button>

            <button
              onClick={() => {
                setEditorsOpen(false);
                setPanelEditMode(true);
                setPanelSelected(null);
              }}
              style={{
                padding: '10px 14px',
                background: '#2a1d10',
                color: '#ff9a3c',
                border: '1px solid #ff9a3c',
                borderRadius: 8,
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                fontSize: 14,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              🎯 Двигать кнопки панели
            </button>

            <button
              onClick={() => {
                setEditorsOpen(false);
                setPanelSizeEditor(true);
              }}
              style={{
                padding: '10px 14px',
                background: '#2a1d10',
                color: '#7ec8e3',
                border: '1px solid #7ec8e3',
                borderRadius: 8,
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                fontSize: 14,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              📏 Размер панелей (полка и планка)
            </button>

            <button
              onClick={() => setEditorsOpen(false)}
              style={{
                marginTop: 4,
                padding: '8px 0',
                background: 'rgba(60,40,20,0.8)',
                color: '#e8c547',
                border: '1px solid #c9a227',
                borderRadius: 8,
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Закрыть
            </button>
          </div>
        </div>,
        document.body
      )}

      {/* Редактор размеров панелей: полка юнитов и нижняя планка */}
      {panelSizeEditor && createPortal(
        <div
          style={{
            position: 'fixed',
            top: 42,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9990,
            background: 'rgba(20,14,8,0.96)',
            border: '2px solid #7ec8e3',
            borderRadius: 12,
            padding: '10px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            fontFamily: 'Georgia, serif',
            color: '#f0e6d2',
            boxShadow: '0 8px 28px rgba(0,0,0,0.9)',
            minWidth: 420,
            maxWidth: '92vw',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: '#7ec8e3' }}>📏 Размер панелей</div>
            <button
              onClick={() => setPanelSizeEditor(false)}
              style={{
                padding: '4px 14px',
                background: 'linear-gradient(180deg, #8fd18f, #4a7fb8)',
                color: '#0a1a10',
                border: '1px solid #7ec8e3',
                borderRadius: 6,
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'Georgia, serif',
              }}
            >
              Готово
            </button>
          </div>

          <div style={{ fontSize: 11, color: '#d8c8a8' }}>
            Двигай ползунки — панели меняются сразу. Размеры сохраняются сами и не сбрасываются при перезагрузке.
          </div>

          {([
            { key: 'top', label: 'Верхняя панель — полка с юнитами', wx: panelSizes.topX, wy: panelSizes.topY, def: PANEL_TOP_DEFAULT },
            { key: 'bot', label: 'Нижняя панель — планка', wx: panelSizes.botX, wy: panelSizes.botY, def: PANEL_BOTTOM_DEFAULT },
          ] as const).map((row) => (
            <div
              key={row.key}
              style={{
                border: '1px solid #5a4a2a',
                borderRadius: 8,
                padding: '8px 10px',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                background: 'rgba(60,40,20,0.5)',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 700, color: '#ffe07a' }}>{row.label}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                <span style={{ minWidth: 64, color: '#d8c8a8' }}>Ширина</span>
                <input
                  type="range"
                  min={20}
                  max={120}
                  step={1}
                  value={Math.round(row.wx * 100)}
                  onChange={(e) => setPanelSizes((prev) => ({ ...prev, [row.key === 'top' ? 'topX' : 'botX']: Number(e.target.value) / 100 } as PanelSizes))}
                  style={{ flex: 1, cursor: 'pointer' }}
                />
                <span style={{ minWidth: 42, textAlign: 'right', color: '#7dff8a' }}>{Math.round(row.wx * 100)}%</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                <span style={{ minWidth: 64, color: '#d8c8a8' }}>Высота</span>
                <input
                  type="range"
                  min={20}
                  max={120}
                  step={1}
                  value={Math.round(row.wy * 100)}
                  onChange={(e) => setPanelSizes((prev) => ({ ...prev, [row.key === 'top' ? 'topY' : 'botY']: Number(e.target.value) / 100 } as PanelSizes))}
                  style={{ flex: 1, cursor: 'pointer' }}
                />
                <span style={{ minWidth: 42, textAlign: 'right', color: '#7dff8a' }}>{Math.round(row.wy * 100)}%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => setPanelSizes((prev) => (row.key === 'top' ? { ...prev, topX: PANEL_TOP_DEFAULT, topY: PANEL_TOP_DEFAULT } : { ...prev, botX: PANEL_BOTTOM_DEFAULT, botY: PANEL_BOTTOM_DEFAULT }))}
                  style={{
                    padding: '3px 12px',
                    background: 'rgba(184,74,58,0.5)',
                    color: '#fff',
                    border: '1px solid #b84a3a',
                    borderRadius: 6,
                    fontWeight: 700,
                    fontSize: 12,
                    cursor: 'pointer',
                    fontFamily: 'Georgia, serif',
                  }}
                >
                  Сброс
                </button>
              </div>
            </div>
          ))}
        </div>,
        document.body
      )}

      {/* Панель управления редактора кнопок */}
      {panelEditMode && (
        <div
          style={{
            position: 'fixed',
            top: 42,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9990,
            background: 'rgba(20,14,8,0.96)',
            border: '2px solid #ff9a3c',
            borderRadius: 12,
            padding: '10px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            fontFamily: 'Georgia, serif',
            color: '#ffe07a',
            boxShadow: '0 8px 28px rgba(0,0,0,0.9)',
            minWidth: 380,
            maxWidth: '90vw',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>🎯 Режим настройки кнопок</div>
            <button
              onClick={() => { setPanelEditMode(false); setPanelSelected(null); }}
              style={{
                padding: '4px 14px',
                background: 'linear-gradient(180deg, #8fd18f, #4a7fb8)',
                color: '#0a1a10',
                border: '1px solid #7ec8e3',
                borderRadius: 6,
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'Georgia, serif',
              }}
            >
              Готово
            </button>
          </div>

          <div style={{ fontSize: 11, color: '#d8c8a8' }}>
            Тащи рамки мышкой. Для точности выбери рамку и жми стрелки (шаг 0.5%).
          </div>

          {panelSelected ? (() => {
            const box = panelHotspots[panelSelected];
            return (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, flexWrap: 'wrap' }}>
                  <span style={{ color: '#ff9a3c', fontWeight: 700 }}>Выбрано:</span>
                  <span style={{ color: '#fff6cc' }}>{HOTSPOT_LABELS[panelSelected]}</span>
                  <span style={{ color: '#a89878' }}>L {box.left} · T {box.top} · W {box.width} · H {box.height}</span>
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <button onClick={() => adjustSelected(0, -0.5, 0, 0)} style={smallBtn} title="Вверх">↑</button>
                  <button onClick={() => adjustSelected(0, 0.5, 0, 0)} style={smallBtn} title="Вниз">↓</button>
                  <button onClick={() => adjustSelected(-0.5, 0, 0, 0)} style={smallBtn} title="Влево">←</button>
                  <button onClick={() => adjustSelected(0.5, 0, 0, 0)} style={smallBtn} title="Вправо">→</button>
                  <button onClick={() => adjustSelected(0, 0, -0.5, 0)} style={smallBtn} title="Сузить">Уже</button>
                  <button onClick={() => adjustSelected(0, 0, 0.5, 0)} style={smallBtn} title="Расширить">Шире</button>
                  <button onClick={() => adjustSelected(0, 0, 0, -0.5)} style={smallBtn} title="Ниже по высоте">Ниже</button>
                  <button onClick={() => adjustSelected(0, 0, 0, 0.5)} style={smallBtn} title="Выше по высоте">Выше</button>
                  <button
                    onClick={() => { setPanelHotspots(prev => ({ ...prev, [panelSelected]: DEFAULT_HOTSPOTS[panelSelected] })); }}
                    style={{ ...smallBtn, background: 'rgba(184,74,58,0.5)', color: '#fff', borderColor: '#b84a3a' }}
                  >
                    Сброс
                  </button>
                </div>
              </>
            );
          })() : (
            <div style={{ fontSize: 12, color: '#a89878', textAlign: 'center' }}>
              Кликни по рамке — выбери кнопку.
            </div>
          )}

          <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                if (confirm('Сбросить все кнопки к заводским настройкам? Это действие нельзя отменить.')) {
                  setPanelHotspots(DEFAULT_HOTSPOTS);
                }
              }}
              style={{ ...smallBtn, background: 'rgba(184,74,58,0.5)', color: '#fff', borderColor: '#b84a3a' }}
            >
              Сбросить все
            </button>
            <button onClick={() => setPanelShowSettings(true)} style={smallBtn}>
              Показать настройки
            </button>
          </div>
        </div>
      )}

      {/* Модалка с координатами (можно скопировать) */}
      {panelShowSettings && createPortal(
        <div
          onClick={() => setPanelShowSettings(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 999999,
            background: 'rgba(0,0,0,0.75)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(560px, 94vw)',
              background: 'linear-gradient(180deg, rgba(30,22,14,0.98), rgba(14,10,6,0.99))',
              border: '2px solid #c9a227',
              borderRadius: 12,
              padding: '16px 18px',
              color: '#f0e6d2',
              fontFamily: 'Georgia, serif',
              display: 'flex', flexDirection: 'column', gap: 10,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 700, color: '#ffe07a' }}>
              Настройки кнопок (можно скопировать и прислать)
            </div>
            <textarea
              readOnly
              value={JSON.stringify(panelHotspots, null, 2)}
              onClick={(e) => (e.currentTarget as HTMLTextAreaElement).select()}
              style={{
                width: '100%',
                height: 320,
                background: '#0e1a14',
                color: '#d8f0e0',
                border: '1px solid #4a7a5a',
                borderRadius: 6,
                padding: 8,
                fontFamily: 'monospace',
                fontSize: 11,
                resize: 'vertical',
              }}
            />
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button
                onClick={() => {
                  try {
                    navigator.clipboard.writeText(JSON.stringify(panelHotspots, null, 2));
                    setNotice('Скопировано в буфер обмена.');
                  } catch {
                    setNotice('Не удалось скопировать — выдели текст и нажми Ctrl+C.');
                  }
                }}
                style={smallBtn}
              >
                Скопировать
              </button>
              <button onClick={() => setPanelShowSettings(false)} style={smallBtn}>Закрыть</button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Всплывающее окошко-уведомление */}
      {notice && createPortal(
        <div
          onClick={() => setNotice(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 999999,
            background: 'rgba(0,0,0,0.72)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(360px, 92vw)',
              background: 'linear-gradient(180deg, rgba(30,22,14,0.98), rgba(14,10,6,0.99))',
              border: '2px solid #c9a227',
              borderRadius: 12,
              padding: '16px 18px',
              color: '#f0e6d2',
              fontFamily: 'Georgia, serif',
              textAlign: 'center',
              boxShadow: '0 12px 40px rgba(0,0,0,0.9)',
              display: 'flex', flexDirection: 'column', gap: 12,
            }}
          >
            <div style={{ fontSize: 15, color: '#ffe07a', fontWeight: 700 }}>Королевство</div>
            <div style={{ fontSize: 13, color: '#d8c8a8' }}>{notice}</div>
            <button
              onClick={() => setNotice(null)}
              style={{
                alignSelf: 'center',
                padding: '7px 26px',
                background: 'linear-gradient(180deg, #f5d76e, #b8860b)',
                color: '#1a1410',
                border: '1px solid #c9a227',
                borderRadius: 8,
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              ОК
            </button>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
export function ShelterPanel({ army, token, onClose, onRefresh }: { army: Army[]; token: string | null; onClose: () => void; onRefresh: () => Promise<void> }) {
  const [step, setStep] = useState(1000);
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState('');

  const steps = [1, 10, 100, 1000, 10000];
  const nextStep = () => {
    const idx = steps.indexOf(step);
    setStep(steps[(idx + 1) % steps.length]);
  };

  const getRow = (type: string) => army.find(a => (a.unit_type as string) === type);
  const getCity = (type: string) => { const r = getRow(type); return r ? r.count : 0; };
  const getShelter = (type: string) => { const r = getRow(type); return r ? (r.shelter_count || 0) : 0; };

  const move = async (unitType: UnitKey, direction: 'to_shelter' | 'to_city') => {
    if (!token) return;
    const available = direction === 'to_shelter' ? getCity(unitType) : getShelter(unitType);
    if (available <= 0) return;
    const amt = Math.min(step, available);
    setBusy(unitType + direction);
    setErr('');
    try {
      await api('/api/shelter/move', 'POST', { unitType, amount: amt, direction }, token);
      await onRefresh();
    } catch (e: any) {
      setErr(e.message || 'Ошибка');
    }
    setBusy(null);
  };

  const unitList: { key: UnitKey; name: string; img: string }[] = [
    { key: 'servants', name: 'Служитель', img: unitServantsImg },
    { key: 'warrior', name: 'Пехота', img: unitWarriorImg },
    { key: 'cavalry', name: 'Всадник', img: unitCavalryImg },
    { key: 'sky', name: 'Летающий', img: unitSkyImg },
    { key: 'archer', name: 'Стрелок', img: unitArcherImg },
    { key: 'monk', name: 'Монах', img: unitMonkImg },
  ];

  const SLOT = 86;

  const Slot = ({ children }: any) => (
    <div style={{
      position: 'relative',
      width: SLOT,
      height: SLOT,
      borderRadius: 8,
      border: '2px solid #c9a227',
      background: 'linear-gradient(180deg, #2a1d10 0%, #0f0a06 100%)',
      boxShadow: 'inset 0 0 10px rgba(0,0,0,0.9), 0 2px 6px rgba(0,0,0,0.6)',
      overflow: 'hidden',
      flexShrink: 0,
    }}>
      {children}
    </div>
  );

  const HeroSlot = () => (
    <Slot>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(circle at 50% 35%, #3a3a3a, #1a1a1a 85%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 42, color: '#6a6a6a', fontFamily: 'Georgia, serif', fontWeight: 900,
        filter: 'grayscale(1)',
      }}>
        👑
      </div>
    </Slot>
  );

  const Arrow = ({ dir, disabled, onClick, title }: any) => (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={{
        width: SLOT,
        height: 26,
        background: disabled
          ? '#2a1d10'
          : (dir === 'down'
              ? 'linear-gradient(180deg, #ffe08a, #b8860b)'
              : 'linear-gradient(180deg, #8fd18f, #4a7fb8)'),
        color: disabled ? '#5a4a2a' : '#1a1410',
        border: '1.5px solid #c9a227',
        borderRadius: 6,
        fontSize: 16,
        fontWeight: 900,
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: 'Georgia, serif',
        lineHeight: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
        boxShadow: '0 2px 5px rgba(0,0,0,0.7)',
      }}
    >
      {dir === 'down' ? '▼' : '▲'}
    </button>
  );

  return createPortal(
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 900, background: 'rgba(0,0,0,0.55)' }}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'absolute',
          bottom: 200,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(730px, 96vw)',
          background: 'linear-gradient(180deg, rgba(30,22,14,0.98), rgba(14,10,6,0.99))',
          border: '2px solid #c9a227',
          borderRadius: 14,
          padding: '14px 16px',
          boxShadow: '0 12px 40px rgba(0,0,0,0.9)',
          fontFamily: 'Georgia, serif',
          color: '#f0e6d2',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #4a3a26', paddingBottom: 8, marginBottom: 12 }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#ffe07a' }}>🏠 Убежище</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button onClick={nextStep} title="Изменить шаг" style={{ padding: '4px 14px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, fontWeight: 700, cursor: 'pointer', fontFamily: 'Georgia, serif', minWidth: 64 }}>{step}</button>
            <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontFamily: 'Georgia, serif' }}>✕</button>
          </div>
        </div>

        {err && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center', marginBottom: 8 }}>{err}</div>
        )}

        {/* Верхний ряд — войска в городе */}
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
          <HeroSlot />
          {unitList.map(u => {
            const cnt = getCity(u.key);
            return (
              <Slot key={u.key}>
                <img src={u.img} alt={u.name} draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: cnt > 0 ? 1 : 0.35, filter: cnt > 0 ? 'none' : 'grayscale(1)' }} />
                {cnt > 0 && (
                  <span style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 13, fontWeight: 900, color: '#fff', textShadow: '0 1px 3px #000, 0 0 5px #000, 1px 1px 0 #000, -1px -1px 0 #000', lineHeight: 1 }}>{cnt}</span>
                )}
              </Slot>
            );
          })}
        </div>

        {/* Стрелки вниз — убрать в убежище */}
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', margin: '6px 0' }}>
          <div style={{ width: SLOT, display: 'flex', justifyContent: 'center' }}>
            <Arrow dir="down" disabled={true} onClick={() => {}} title="Герой — скоро" />
          </div>
          {unitList.map(u => {
            const cnt = getCity(u.key);
            return (
              <div key={u.key} style={{ width: SLOT, display: 'flex', justifyContent: 'center' }}>
                <Arrow dir="down" disabled={cnt <= 0 || busy !== null} onClick={() => move(u.key, 'to_shelter')} title="Убрать в убежище" />
              </div>
            );
          })}
        </div>

        {/* Нижний ряд — войска в убежище */}
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
          <HeroSlot />
          {unitList.map(u => {
            const cnt = getShelter(u.key);
            return (
              <Slot key={u.key}>
                <img src={u.img} alt={u.name} draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: cnt > 0 ? 1 : 0.35, filter: cnt > 0 ? 'none' : 'grayscale(1)' }} />
                {cnt > 0 && (
                  <span style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 13, fontWeight: 900, color: '#fff', textShadow: '0 1px 3px #000, 0 0 5px #000, 1px 1px 0 #000, -1px -1px 0 #000', lineHeight: 1 }}>{cnt}</span>
                )}
              </Slot>
            );
          })}
        </div>

        {/* Стрелки вверх — вернуть в город */}
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginTop: 6 }}>
          <div style={{ width: SLOT, display: 'flex', justifyContent: 'center' }}>
            <Arrow dir="up" disabled={true} onClick={() => {}} title="Герой — скоро" />
          </div>
          {unitList.map(u => {
            const cnt = getShelter(u.key);
            return (
              <div key={u.key} style={{ width: SLOT, display: 'flex', justifyContent: 'center' }}>
                <Arrow dir="up" disabled={cnt <= 0 || busy !== null} onClick={() => move(u.key, 'to_city')} title="Вернуть в город" />
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 11, color: '#a89878', textAlign: 'center', marginTop: 10 }}>
          Шаг: {step}. Нажми число сверху слева, чтобы изменить. ▼ — убрать в убежище, ▲ — вернуть в город.
        </div>
      </div>
    </div>,
    document.body
  );
}
function buildDefaultWallsAndTile() {
  let NW = 1920, NH = 1080;
  try {
    const rawBase = localStorage.getItem('citySceneBase');
    if (rawBase) {
      const p = JSON.parse(rawBase);
      if (typeof p.w === 'number' && p.w > 200 && typeof p.h === 'number' && p.h > 200) {
        NW = p.w; NH = p.h;
      }
    } else if (typeof window !== 'undefined') {
      NW = window.innerWidth; NH = window.innerHeight;
    }
  } catch {}
  const cx = NW / 2, cy = NH / 2 - 24;
  const rx = Math.min(540, NW * 0.36);
  const ry = Math.min(320, NH * 0.37);
  const N = 44;
  const walls: WallObj[] = [];
  const pts: { x: number; y: number }[] = [];
  const gateAngleDeg = 150;
  let gateIdx = 0;
  let bestDiff = 999;
  for (let i = 0; i < N; i++) {
    const deg = (360 * i) / N;
    let diff = Math.abs(deg - gateAngleDeg);
    if (diff > 180) diff = 360 - diff;
    if (diff < bestDiff) { bestDiff = diff; gateIdx = i; }
  }
  for (let i = 0; i < N; i++) {
    const a = (Math.PI * 2 * i) / N;
    const x = cx + rx * Math.cos(a);
    const y = cy + ry * Math.sin(a);
    const tx = -rx * Math.sin(a);
    const ty = ry * Math.cos(a);
    const angle = Math.atan2(ty, tx) * 180 / Math.PI;
    walls.push({
      id: i + 1,
      type: i === gateIdx ? 'gate' : 'straight',
      x: Math.round(x),
      y: Math.round(y),
      angle: Math.round(angle),
      gateOpen: false,
    });
    pts.push({ x: Math.round(x), y: Math.round(y + 24) });
  }
  return { walls, pts };
}
function recomputeTileFromWalls(walls: WallObj[]): { x: number; y: number }[] {
  if (walls.length < 3) return [];
  const cx = walls.reduce((s, o) => s + o.x, 0) / walls.length;
  const cy = walls.reduce((s, o) => s + o.y, 0) / walls.length;
  return [...walls]
    .sort((a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx))
    .map(o => ({ x: o.x, y: o.y + 24 }));
}

function MerchantSchoolModal({
  info, lvl, city, training, now, buildingId, trainedCount,
  cellNumber, schoolCount, onPrev, onNext,
  onClose, onTrain,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  training: TrainingRow[];
  now: number;
  buildingId: number;
  trainedCount: number;
  cellNumber: number | null;
  schoolCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onTrain: (count: number, builders: number) => Promise<void>;
}) {
    const rule = { gold: 1000, population: 100, needed: 100, baseTime: 3600, levelTimes: [3600, 2400, 1500, 900, 600, 300, 120] };
    const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const limit = lvl;
  const prepared = trainedCount;
  const myQueue = training.filter(q => q.unit_type === 'merchant' && (q.building_id ?? 0) === buildingId);
    const inQueue = myQueue.reduce((s, q) => s + q.count, 0);
  const queueEnd = myQueue.length > 0 ? Math.max(...myQueue.map(q => new Date(q.ends_at).getTime())) : 0;
  const totalRemainMs = Math.max(0, queueEnd - now);
  const stepMs = (rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime || 3600) * 1000;
  const nextMs = Math.min(totalRemainMs, stepMs);
  const free = Math.max(0, limit - prepared - inQueue);

  const safeCount = Math.max(1, Math.min(count, Math.max(1, free)));
      useEffect(() => {
    setCount(Math.max(1, free));
  }, [free]);

  const baseTime = rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime || 3600;
  const totalGold = rule.gold * safeCount;
  const totalPop = rule.population * safeCount;
    const totalTime = baseTime;

  

  const fmt = (sec: number) => {
    const s = Math.max(0, Math.round(sec));
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

    const order = async () => {
    if (busy) return;
    setErr('');
    if (free <= 0) { setErr('Лимит купцов исчерпан'); return; }
    if (city.gold < totalGold) { setErr('Не хватает золота'); return; }
    if (city.population < totalPop) { setErr('Не хватает населения'); return; }
    setBusy(true);
    try { await onTrain(safeCount, 0); setCount(1); }
    catch (e: any) { setErr(e?.message || 'Ошибка'); }
    setBusy(false);
  };

  

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(720px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

               {err && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{err}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 4 }}>
          {schoolCount > 1 && (
            <button onClick={onPrev} title="Предыдущее училище" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="merchant_school" size={80} />
          {schoolCount > 1 && (
            <button onClick={onNext} title="Следующее училище" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    <div style={{ width: 120, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <img src={icoMerchant} alt="Купец" draggable={false} style={{ width: 64, height: 64, objectFit: 'contain' }} />
            <div style={{ fontSize: 13, color: '#ffe07a', fontWeight: 700 }}>{UNIT_NAMES.merchant.name}</div>
            <div style={{ fontSize: 11, color: '#a89878' }}>{limit}/{limit}</div>
            <button
              title="Длительность исходящих миссий (доступно с премиумом)"
              style={{ width: 36, height: 36, background: 'linear-gradient(180deg, #3a2a18, #1f1408)', border: '2px solid #c9a227', borderRadius: 6, cursor: 'help', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 2px 6px rgba(0,0,0,0.7)' }}
            >
              <svg width="24" height="24" viewBox="0 0 32 32">
                <rect x="6" y="4" width="20" height="24" fill="#e8d8a8" stroke="#8a6d1a" strokeWidth="1.5" />
                <ellipse cx="16" cy="4" rx="10" ry="2.5" fill="#c9a227" stroke="#8a6d1a" strokeWidth="1" />
                <ellipse cx="16" cy="28" rx="10" ry="2.5" fill="#c9a227" stroke="#8a6d1a" strokeWidth="1" />
                <path d="M12 9 H20 L16 16 Z" fill="#8a6d1a" />
                <path d="M12 23 H20 L16 16 Z" fill="#c9a227" />
                <line x1="16" y1="9" x2="16" y2="23" stroke="#8a6d1a" strokeWidth="1" />
              </svg>
            </button>
          </div>

          <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#c8b898', minWidth: 84 }}>Количество</span>
              <input
                type="number"
                min={1}
                max={Math.max(1, free)}
                value={safeCount}
                onChange={(e) => setCount(Math.max(1, Math.min(free || 1, Number(e.target.value) || 1)))}
                disabled={free <= 0}
                style={{ width: 70, padding: '6px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 13 }}
              />
              
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>за</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconGold} alt="Золото" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalGold}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconPopulation} alt="Население" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalPop}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Время</span>
              <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalTime)}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                            <button
                onClick={order}
                disabled={busy}
                style={{
                  padding: '8px 22px',
                  background: 'linear-gradient(180deg, #f5d76e, #b8860b)',
                  color: '#1a1410',
                  border: '2px solid #c9a227',
                  borderRadius: 8,
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: busy ? 'wait' : 'pointer',
                  opacity: busy ? 0.7 : 1,
                }}
              >
                {busy ? '...' : 'Заказать'}
              </button>
              
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, flexWrap: 'wrap' }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Тренируются</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(nextMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>следующий</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalRemainMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>все</span>
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{inQueue}</span>
          </div>

          
        </div>

                <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input
            type="range"
            min={1}
            max={1}
            value={1}
            disabled
            style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }}
          />
          
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}


function ScoutHouseEnterModal({
  info, lvl, city, training, now, buildingId, trainedCount,
  cellNumber, scoutHouseCount, onPrev, onNext,
  onClose, onTrain,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  training: TrainingRow[];
  now: number;
  buildingId: number;
  trainedCount: number;
  cellNumber: number | null;
  scoutHouseCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onTrain: (count: number, builders: number) => Promise<void>;
}) {
    const rule = { gold: 50, population: 5, needed: 0, baseTime: 420, levelTimes: [420, 360, 300, 240, 180, 120, 60] };
    const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const limits = [10, 15, 20, 25, 30, 40, 50];
  const limit = limits[Math.max(0, Math.min(6, lvl - 1))];
  const prepared = trainedCount;
  const myQueue = training.filter(q => q.unit_type === 'scout' && (q.building_id ?? 0) === buildingId);
    const inQueue = myQueue.reduce((s, q) => s + q.count, 0);
  const queueEnd = myQueue.length > 0 ? Math.max(...myQueue.map(q => new Date(q.ends_at).getTime())) : 0;
  const totalRemainMs = Math.max(0, queueEnd - now);
  const stepMs = (rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime || 3600) * 1000;
  const nextMs = Math.min(totalRemainMs, stepMs);
  const free = Math.max(0, limit - prepared - inQueue);

  const safeCount = Math.max(1, Math.min(count, Math.max(1, free)));
      useEffect(() => {
    setCount(Math.max(1, free));
  }, [free]);

  const baseTime = rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime || 3600;
  const totalGold = rule.gold * safeCount;
  const totalPop = rule.population * safeCount;
    const totalTime = baseTime;

  

  const fmt = (sec: number) => {
    const s = Math.max(0, Math.round(sec));
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

    const order = async () => {
    if (busy) return;
    setErr('');
    if (free <= 0) { setErr('Лимит разведчиков исчерпан'); return; }
    if (city.gold < totalGold) { setErr('Не хватает золота'); return; }
    if (city.population < totalPop) { setErr('Не хватает населения'); return; }
    setBusy(true);
    try { await onTrain(safeCount, 0); setCount(1); }
    catch (e: any) { setErr(e?.message || 'Ошибка'); }
    setBusy(false);
  };

  

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(720px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

               {err && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{err}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 4 }}>
          {scoutHouseCount > 1 && (
            <button onClick={onPrev} title="Предыдущее доме разведчиков" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="scout_house" size={80} />
          {scoutHouseCount > 1 && (
            <button onClick={onNext} title="Следующее доме разведчиков" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    <div style={{ width: 120, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <img src={unitScoutImg} alt="Разведчик" draggable={false} style={{ width: 64, height: 64, objectFit: 'contain' }} />
            <div style={{ fontSize: 13, color: '#ffe07a', fontWeight: 700 }}>{UNIT_NAMES.scout.name}</div>
            <div style={{ fontSize: 11, color: '#a89878' }}>{limit}/{limit}</div>
          </div>

          <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#c8b898', minWidth: 84 }}>Количество</span>
              <input
                type="number"
                min={1}
                max={Math.max(1, free)}
                value={safeCount}
                onChange={(e) => setCount(Math.max(1, Math.min(free || 1, Number(e.target.value) || 1)))}
                disabled={free <= 0}
                style={{ width: 70, padding: '6px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 13 }}
              />
              
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>за</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconGold} alt="Золото" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalGold}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconPopulation} alt="Население" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalPop}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Время</span>
              <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalTime)}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                            <button
                onClick={order}
                disabled={busy}
                style={{
                  padding: '8px 22px',
                  background: 'linear-gradient(180deg, #f5d76e, #b8860b)',
                  color: '#1a1410',
                  border: '2px solid #c9a227',
                  borderRadius: 8,
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: busy ? 'wait' : 'pointer',
                  opacity: busy ? 0.7 : 1,
                }}
              >
                {busy ? '...' : 'Заказать'}
              </button>
              
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, flexWrap: 'wrap' }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Тренируются</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(nextMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>следующий</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalRemainMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>все</span>
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{inQueue}</span>
          </div>

          
        </div>

                <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input
            type="range"
            min={1}
            max={1}
            value={1}
            disabled
            style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }}
          />
          
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}


function ReflectionChamberEnterModal({
  info, lvl, city, training, now, buildingId, trainedCount,
  cellNumber, chamberCount, onPrev, onNext,
  onClose, onTrain,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  training: TrainingRow[];
  now: number;
  buildingId: number;
  trainedCount: number;
  cellNumber: number | null;
  chamberCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onTrain: (count: number, builders: number) => Promise<void>;
}) {
  const rule = { gold: 50, food: 50, population: 50, needed: 0, baseTime: 14400, levelTimes: [14400, 10800, 7200, 3600, 1800, 900, 450] };
  const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const limits = [4, 6, 8, 10, 12, 14, 16];
  const limit = limits[Math.max(0, Math.min(6, lvl - 1))];
  const myQueue = training.filter(q => q.unit_type === 'reflector' && (q.building_id ?? 0) === buildingId);
  const inQueue = myQueue.reduce((sum, q) => sum + q.count, 0);
  const queueEnd = myQueue.length > 0 ? Math.max(...myQueue.map(q => new Date(q.ends_at).getTime())) : 0;
  const totalRemainMs = Math.max(0, queueEnd - now);
  const stepMs = (rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime) * 1000;
  const nextMs = Math.min(totalRemainMs, stepMs);
  const free = Math.max(0, limit - trainedCount - inQueue);
  const safeCount = Math.max(1, Math.min(count, Math.max(1, free)));
  useEffect(() => { setCount(Math.max(1, free)); }, [free]);
  const baseTime = rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime;
  const totalGold = rule.gold * safeCount;
  const totalFood = rule.food * safeCount;
  const totalPop = rule.population * safeCount;
  const totalTime = baseTime;
  const fmt = (sec: number) => {
    const value = Math.max(0, Math.round(sec));
    return `${String(Math.floor(value / 3600)).padStart(2, '0')}:${String(Math.floor((value % 3600) / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
  };
  const order = async () => {
    if (busy) return;
    setErr('');
    if (free <= 0) { setErr('Лимит отражателей исчерпан'); return; }
    if (city.gold < totalGold) { setErr('Не хватает золота'); return; }
    if (city.food < totalFood) { setErr('Не хватает еды'); return; }
    if (city.population < totalPop) { setErr('Не хватает населения'); return; }
    setBusy(true);
    try { await onTrain(safeCount, 0); setCount(1); }
    catch (e: any) { setErr(e?.message || 'Ошибка'); }
    setBusy(false);
  };
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(720px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>{info.name} · ур. {lvl}</h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>
        {err && <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{err}</div>}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 4 }}>
          {chamberCount > 1 && <button onClick={onPrev} title="Предыдущая палата отражений" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}><svg width="26" height="26" viewBox="0 0 24 24"><polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>}
          <BuildingVisual type="reflection_chamber" size={80} />
          {chamberCount > 1 && <button onClick={onNext} title="Следующая палата отражений" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}><svg width="26" height="26" viewBox="0 0 24 24"><polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>}
        </div>
        {cellNumber !== null && <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>}
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div title="Палата отражений и тайных знаний" style={{ width: 120, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'help' }}>
            <img src={unitReflectorImg} alt="Отражатель" draggable={false} style={{ width: 64, height: 64, objectFit: 'contain' }} />
            <div style={{ fontSize: 13, color: '#ffe07a', fontWeight: 700 }}>{UNIT_NAMES.reflector.name}</div>
            <div style={{ fontSize: 11, color: '#a89878' }}>{trainedCount}/{limit}</div>
          </div>
          <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#c8b898', minWidth: 84 }}>Количество</span>
              <input type="number" min={1} max={Math.max(1, free)} value={safeCount} onChange={(e) => setCount(Math.max(1, Math.min(free || 1, Number(e.target.value) || 1)))} disabled={free <= 0} style={{ width: 70, padding: '6px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 13 }} />
              <button onClick={order} disabled={busy || free <= 0} style={{ padding: '6px 16px', background: (busy || free <= 0) ? '#3a2a18' : 'linear-gradient(180deg, #f5d76e, #b8860b)', color: (busy || free <= 0) ? '#8a7a5a' : '#1a1410', border: '2px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 13, cursor: (busy || free <= 0) ? 'not-allowed' : 'pointer', opacity: (busy || free <= 0) ? 0.6 : 1 }}>{busy ? '...' : 'Заказать'}</button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>за</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}><img src={iconGold} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />{totalGold}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}><img src={iconFood} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />{totalFood}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}><img src={iconPopulation} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />{totalPop}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}><span style={{ color: '#c8b898' }}>Время</span><span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalTime)}</span></div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, flexWrap: 'wrap' }}><span style={{ color: '#e8c547', fontWeight: 700 }}>Тренируются</span><span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(nextMs / 1000)}</span><span style={{ color: '#c8b898' }}>следующий</span><span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalRemainMs / 1000)}</span><span style={{ color: '#c8b898' }}>все</span><span style={{ color: '#ffe07a', fontWeight: 700 }}>{inQueue}</span></div>
        </div>
        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}><span style={{ color: '#7a6a4a' }}>Строители</span><span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span></div><input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} /></div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}><button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>ОК</button></div>
      </div>
    </div>
  );
}


function VisionSanctuaryEnterModal({
  info, lvl, city, training, now, buildingId, trainedCount,
  cellNumber, visionSanctuaryCount, onPrev, onNext,
  onClose, onTrain,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  training: TrainingRow[];
  now: number;
  buildingId: number;
  trainedCount: number;
  cellNumber: number | null;
  visionSanctuaryCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onTrain: (count: number, builders: number) => Promise<void>;
}) {
    const rule = { gold: 10, food: 10, population: 20, needed: 0, baseTime: 500, levelTimes: [500, 300, 180, 50, 15, 10, 5] };
    const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const limits = [4, 6, 8, 10, 12, 14, 16];
  const limit = limits[Math.max(0, Math.min(6, lvl - 1))];
  const prepared = trainedCount;
  const myQueue = training.filter(q => q.unit_type === 'seer' && (q.building_id ?? 0) === buildingId);
    const inQueue = myQueue.reduce((s, q) => s + q.count, 0);
  const queueEnd = myQueue.length > 0 ? Math.max(...myQueue.map(q => new Date(q.ends_at).getTime())) : 0;
  const totalRemainMs = Math.max(0, queueEnd - now);
  const stepMs = (rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime || 3600) * 1000;
  const nextMs = Math.min(totalRemainMs, stepMs);
  const free = Math.max(0, limit - prepared - inQueue);

  const safeCount = Math.max(1, Math.min(count, Math.max(1, free)));
      useEffect(() => {
    setCount(Math.max(1, free));
  }, [free]);

  const baseTime = rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime || 3600;
  const totalGold = rule.gold * safeCount;
  const totalFood = (rule.food || 0) * safeCount;
  const totalPop = rule.population * safeCount;
    const totalTime = baseTime;

  

  const fmt = (sec: number) => {
    const s = Math.max(0, Math.round(sec));
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

    const order = async () => {
    if (busy) return;
    setErr('');
    if (free <= 0) { setErr('Лимит провидцев исчерпан'); return; }
    if (city.gold < totalGold) { setErr('Не хватает золота'); return; }
    if (city.population < totalPop) { setErr('Не хватает населения'); return; }
    if (city.food < totalFood) { setErr('Не хватает еды'); return; }
    setBusy(true);
    try { await onTrain(safeCount, 0); setCount(1); }
    catch (e: any) { setErr(e?.message || 'Ошибка'); }
    setBusy(false);
  };

  

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(720px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

               {err && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{err}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 4 }}>
          {visionSanctuaryCount > 1 && (
            <button onClick={onPrev} title="Предыдущее доме провидцев" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="vision_sanctuary" size={80} />
          {visionSanctuaryCount > 1 && (
            <button onClick={onNext} title="Следующее доме провидцев" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    <div style={{ width: 120, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <img src={unitSeerImg} alt="Провидец" draggable={false} style={{ width: 64, height: 64, objectFit: 'contain' }} />
            <div style={{ fontSize: 13, color: '#ffe07a', fontWeight: 700 }}>{UNIT_NAMES.seer.name}</div>
            <div style={{ fontSize: 11, color: '#a89878' }}>{limit}/{limit}</div>
          </div>

          <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#c8b898', minWidth: 84 }}>Количество</span>
              <input
                type="number"
                min={1}
                max={Math.max(1, free)}
                value={safeCount}
                onChange={(e) => setCount(Math.max(1, Math.min(free || 1, Number(e.target.value) || 1)))}
                disabled={free <= 0}
                style={{ width: 70, padding: '6px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 13 }}
              />
              
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>за</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconGold} alt="Золото" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalGold}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconFood} alt="Еда" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalFood}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconPopulation} alt="Население" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalPop}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Время</span>
              <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalTime)}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                            <button
                onClick={order}
                disabled={busy}
                style={{
                  padding: '8px 22px',
                  background: 'linear-gradient(180deg, #f5d76e, #b8860b)',
                  color: '#1a1410',
                  border: '2px solid #c9a227',
                  borderRadius: 8,
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: busy ? 'wait' : 'pointer',
                  opacity: busy ? 0.7 : 1,
                }}
              >
                {busy ? '...' : 'Заказать'}
              </button>
              
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, flexWrap: 'wrap' }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Тренируются</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(nextMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>следующий</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalRemainMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>все</span>
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{inQueue}</span>
          </div>

          
        </div>

                <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input
            type="range"
            min={1}
            max={1}
            value={1}
            disabled
            style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }}
          />
          
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function AlchemistEnterModal({
  level, cellNumber, scientists, labCount, onPrev, onNext, onClose, onChangeScientists,
}: {
  level: number;
  cellNumber: number | null;
  scientists: number;
  labCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onChangeScientists: (n: number) => void;
}) {
  const maxSci = 15 * level;
  const [localSci, setLocalSci] = useState(scientists);
  const sciPerHour = Math.floor(localSci / 3);

  useEffect(() => { setLocalSci(scientists); }, [scientists]);

  const arrowBtnStyle: React.CSSProperties = {
    width: 40, height: 40, background: 'transparent', border: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 0, cursor: 'pointer',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))',
  };

  const applySci = () => { if (localSci !== scientists) onChangeScientists(localSci); };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(520px, 94vw)', boxShadow: '0 16px 50px rgba(0,0,0,0.9)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 18, margin: 0, textAlign: 'center' }}>
            Лаборатория алхимика · ур. {level}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          {labCount > 1 && (
            <button onClick={onPrev} title="Предыдущая лаборатория" style={arrowBtnStyle}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="alchemist" size={100} />
          {labCount > 1 && (
            <button onClick={onNext} title="Следующая лаборатория" style={arrowBtnStyle}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontSize: 13, marginTop: 4 }}>
          <span style={{ color: '#c8b898' }}>Изучается:</span>
          <img src={icoMonk} alt="" draggable={false} style={{ width: 24, height: 24, objectFit: 'contain' }} />
          <span style={{ color: '#7dff8a', fontWeight: 700 }}>{sciPerHour}/час</span>
          <button title="Настройки (доступно с премиумом)" onClick={() => alert('Магазин — скоро.')} style={{ width: 44, height: 44, background: 'linear-gradient(180deg, #3a2a18, #1f1408)', border: '2px solid #8fd18f', borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, boxShadow: '0 0 12px rgba(143,209,143,0.6), inset 0 1px 0 rgba(255,255,255,0.15)' }}>
            <img src={iconAlchemistPremium} alt="" draggable={false} style={{ width: 32, height: 32, objectFit: 'contain' }} />
          </button>
        </div>

        <div style={{ textAlign: 'center', fontSize: 13, color: '#c8b898', marginTop: 4 }}>Состояние науки</div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: 96, height: 96, background: 'radial-gradient(circle at 50% 45%, #2a4a1a, #0a1408 80%)', border: '2px solid #5c4522', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src={icoMonk} alt="" draggable={false} style={{ width: 72, height: 72, objectFit: 'contain', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8))' }} />
          </div>
        </div>

        <div style={{ marginTop: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Учёные</span>
            <span style={{ color: '#d8c8a8', fontWeight: 700 }}>{localSci} / {maxSci}</span>
          </div>
          <input type="range" min={0} max={maxSci} value={localSci} onChange={(e) => setLocalSci(Number(e.target.value))} onMouseUp={applySci} onTouchEnd={applySci} onKeyUp={applySci} style={{ width: '100%', accentColor: '#c9a227', cursor: 'pointer' }} />
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={() => { applySci(); onClose(); }} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function WarehouseEnterModal({
  level, whCount, onPrev, onNext, onClose,
}: {
  level: number;
  whCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}) {
  const caps = [20000, 40000, 60000, 80000, 120000, 200000, 300000];
  const cap = caps[Math.max(0, Math.min(6, level - 1))] || 20000;

  const arrowBtnStyle: React.CSSProperties = {
    width: 40, height: 40, background: 'transparent', border: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 0, cursor: 'pointer',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))',
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(460px, 94vw)', boxShadow: '0 16px 50px rgba(0,0,0,0.9)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 18, margin: 0, textAlign: 'center' }}>
            Склад · ур. {level}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 4 }}>
          {whCount > 1 && (
            <button onClick={onPrev} title="Предыдущий склад" style={arrowBtnStyle}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="warehouse" size={100} />
          {whCount > 1 && (
            <button onClick={onNext} title="Следующий склад" style={arrowBtnStyle}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 13, marginTop: 4 }}>
          <span style={{ color: '#c8b898' }}>Вмещает ресурсы:</span>
          <span style={{ color: '#ffe07a', fontWeight: 700 }}>{cap}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

  function HouseEnterModal({
  level, population, maxPopulation, cellNumber,
  houseCount, onPrev, onNext, onClose, onShop,
}: {
  level: number;
  population: number;
  maxPopulation: number;
  cellNumber: number | null;
  houseCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onShop: () => void;
}) {
  const slots = 50 * level + 50;
  const over = maxPopulation > 0 && population >= maxPopulation;
  const growth = over ? 0 : level + 1;

  const arrowBtnStyle: React.CSSProperties = {
    width: 40, height: 40, background: 'transparent', border: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 0, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))',
  };

  const shopBtnStyle: React.CSSProperties = {
    width: 44, height: 44,
    background: 'linear-gradient(180deg, #3a2a18, #1f1408)',
    border: '2px solid #c9a227', borderRadius: 6,
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 0, position: 'relative',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 2px 6px rgba(0,0,0,0.7)',
  };

  const plusBadge: React.CSSProperties = {
    position: 'absolute', top: -6, right: -6,
    width: 18, height: 18, borderRadius: '50%',
    background: 'radial-gradient(circle at 35% 30%, #8fd18f, #2a6a2a)',
    border: '1.5px solid #c9a227',
    color: '#fff', fontSize: 14, fontWeight: 900,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    lineHeight: 1, boxShadow: '0 1px 3px rgba(0,0,0,0.8)',
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(460px, 94vw)', boxShadow: '0 16px 50px rgba(0,0,0,0.9)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 10 }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 18, margin: 0, textAlign: 'center' }}>
            Жилище · ур. {level}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 4 }}>
                   {houseCount > 1 && (
            <button onClick={onPrev} title="Предыдущее жилище"
              style={{ ...arrowBtnStyle, cursor: 'pointer' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="house" size={100} />
          {houseCount > 1 && (
            <button onClick={onNext} title="Следующее жилище"
              style={{ ...arrowBtnStyle, cursor: 'pointer' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878', marginBottom: 4 }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, fontSize: 13 }}>
          <span style={{ color: '#c8b898' }}>Жилых мест:</span>
          <span style={{ color: '#ffe07a', fontWeight: 700, minWidth: 34 }}>{slots}</span>
          <button onClick={onShop} title="Увеличить вместимость (в магазине)" style={shopBtnStyle}>
            <img src={iconHouse} alt="" draggable={false} style={{ width: 24, height: 24, objectFit: 'contain' }} />
            <span style={plusBadge}>+</span>
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, fontSize: 13 }}>
          <span style={{ color: '#c8b898' }}>Прирост:</span>
          <img src={iconPopulation} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
          <span
            title={over ? 'Жилища переполнены' : undefined}
            style={{ color: over ? '#ff5a4a' : '#7dff8a', fontWeight: 700, minWidth: 44, cursor: over ? 'help' : 'default' }}
          >
            {growth}/час
          </span>
          <button onClick={onShop} title="Увеличить прирост (в магазине)" style={shopBtnStyle}>
            <img src={iconPopulation} alt="" draggable={false} style={{ width: 24, height: 24, objectFit: 'contain' }} />
            <span style={plusBadge}>+</span>
          </button>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, marginTop: 4 }}>
          <div style={{ fontSize: 13, color: '#7a6a4a', marginBottom: 4 }}>Строители</div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function TempleEnterModal({
  level, cellNumber, army, building, now,
  onClose, onResurrect,
}: {
  level: number;
  cellNumber: number | null;
  army: Army[];
  building: Building | undefined;
  now: number;
  onClose: () => void;
  onResurrect: () => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const pct = TEMPLE_RESURRECT_PCT[Math.max(0, Math.min(6, level - 1))] || 30;

  const unitList: { key: UnitKey; name: string; img: string }[] = [
    { key: 'servants', name: 'Служитель', img: unitServantsImg },
    { key: 'warrior',  name: 'Пехотинец', img: unitWarriorImg },
    { key: 'cavalry',  name: 'Всадник',   img: unitCavalryImg },
    { key: 'sky',      name: 'Летающий',  img: unitSkyImg },
    { key: 'archer',   name: 'Стрелок',   img: unitArcherImg },
    { key: 'monk',     name: 'Монах',     img: unitMonkImg },
  ];

  const getFallen = (type: string) => {
    const row = army.find(a => (a.unit_type as string) === type);
    return row ? (row.fallen_count || 0) : 0;
  };

  const resurrectUnits: Record<string, number> = building?.resurrect_units || {};
  const resurrectEndsAt = building?.resurrect_ends_at ? new Date(building.resurrect_ends_at).getTime() : 0;
  const isBusy = !!(resurrectEndsAt && resurrectEndsAt > now);

  const totalFallen = unitList.reduce((s, u) => s + getFallen(u.key), 0);

  const toResurrect: Record<string, number> = {};
  let totalToResurrect = 0;
  for (const u of unitList) {
    const f = getFallen(u.key);
    if (f > 0) {
      const n = Math.max(1, Math.floor(f * pct / 100));
      toResurrect[u.key] = n;
      totalToResurrect += n;
    }
  }

  const costGold = totalToResurrect * 2;
  const costFood = totalToResurrect * 1;
  const canResurrect = !isBusy && totalFallen > 0 && !busy;

  const order = async () => {
    if (!canResurrect) return;
    setBusy(true); setErr('');
    try { await onResurrect(); }
    catch (e: any) { setErr(e?.message || 'Ошибка'); }
    setBusy(false);
  };

  const fmt = (ms: number) => {
    const s = Math.max(0, Math.floor(ms / 1000));
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

  const slotStyle: React.CSSProperties = {
    position: 'relative',
    width: 64,
    height: 64,
    borderRadius: 8,
    border: '2px solid #c9a227',
    background: 'linear-gradient(180deg, #2a1d10 0%, #0f0a06 100%)',
    boxShadow: 'inset 0 0 10px rgba(0,0,0,0.9), 0 2px 6px rgba(0,0,0,0.6)',
    overflow: 'hidden',
    flexShrink: 0,
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(720px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 18, margin: 0, textAlign: 'center' }}>
            Храм · ур. {level}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <BuildingVisual type="temple" size={96} />
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ textAlign: 'center', fontSize: 13, color: '#e8e0c8' }}>
          Вы можете воскресить {pct}% Ваших войск, погибших на защите
        </div>

        {err && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{err}</div>
        )}

        {/* Верхний ряд — погибшие (серые) */}
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
          {unitList.map(u => {
            const f = getFallen(u.key);
            const n = toResurrect[u.key] || 0;
            return (
              <div key={u.key} title={`${u.name}: погибло ${f}, воскреснет ${n}`} style={slotStyle}>
                <img src={u.img} alt={u.name} draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: f > 0 ? 'grayscale(1) brightness(0.85)' : 'grayscale(1) brightness(0.45)' }} />
                {f > 0 && (
                  <span style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 11, fontWeight: 900, color: '#ffe07a', textShadow: '0 1px 3px #000, 0 0 5px #000', lineHeight: 1 }}>{f}</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Стоимость */}
        <div style={{ textAlign: 'center', fontSize: 13, color: '#c8b898' }}>
          Стоимость воскрешения:{' '}
          {totalToResurrect > 0 ? (
            <>
              <img src={iconGold} alt="" draggable={false} style={{ width: 16, height: 16, verticalAlign: 'middle', objectFit: 'contain' }} /> {costGold}{' '}
              <img src={iconFood} alt="" draggable={false} style={{ width: 16, height: 16, verticalAlign: 'middle', objectFit: 'contain' }} /> {costFood}
            </>
          ) : '—'}
        </div>

        {isBusy && (
          <div style={{ textAlign: 'center', fontSize: 13, color: '#ff5a4a', fontWeight: 700 }}>
            Здание занято воскрешением войск
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button
            onClick={order}
            disabled={!canResurrect}
            style={{
              padding: '8px 30px',
              background: canResurrect ? 'linear-gradient(180deg, #f5d76e, #b8860b)' : '#3a2a18',
              color: canResurrect ? '#1a1410' : '#8a7a5a',
              border: '2px solid #c9a227',
              borderRadius: 8,
              fontFamily: 'Georgia, serif',
              fontWeight: 700,
              fontSize: 14,
              cursor: canResurrect ? 'pointer' : 'not-allowed',
              opacity: canResurrect ? 1 : 0.6,
            }}
          >
            {busy ? '...' : 'Воскресить'}
          </button>
        </div>

        {isBusy && (
          <>
            <div style={{ textAlign: 'center', fontSize: 13, color: '#7ec8e3', fontWeight: 700 }}>
              Войска будут воскрешены через {fmt(resurrectEndsAt - now)}
            </div>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
              {unitList.map(u => {
                const n = Number(resurrectUnits[u.key] || 0);
                if (n <= 0) return null;
                return (
                  <div key={u.key} title={`${u.name}: ${n}`} style={slotStyle}>
                    <img src={u.img} alt={u.name} draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <span style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 11, fontWeight: 900, color: '#fff', textShadow: '0 1px 3px #000, 0 0 5px #000', lineHeight: 1 }}>{n}</span>
                  </div>
                );
              })}
            </div>
          </>
        )}

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function VaultEnterModal({
  info, lvl, cellNumber, onClose,
}: {
  info: BuildingInfo;
  lvl: number;
  cellNumber: number | null;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'artifacts' | 'sets' | 'upgrade'>('artifacts');
  const [itemPage, setItemPage] = useState(1);
  const soon = () => alert('Скоро.');

  const tabBtn = (key: string, label: string) => {
    const active = tab === key;
    return (
      <button
        key={key}
        onClick={() => setTab(key as any)}
        style={{
          padding: '5px 14px',
          background: active ? 'linear-gradient(180deg, #e8d08a, #b8963b)' : '#2a1d10',
          color: active ? '#1a1410' : '#e8d0a0',
          border: active ? '1px solid #ffe07a' : '1px solid #4a3a26',
          borderRadius: '8px 8px 0 0',
          fontFamily: 'Georgia, serif',
          fontSize: 12,
          fontWeight: 700,
          cursor: 'pointer',
        }}
      >
        {label}
      </button>
    );
  };

  const emptySlot = (key: number | string, size = 36) => (
    <div key={key} style={{ width: size, height: size, borderRadius: 6, border: '1px solid #6b4f14', background: 'linear-gradient(180deg, #3a2414, #1e1208)', boxShadow: 'inset 0 0 6px rgba(0,0,0,0.8)' }} />
  );

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(860px, 96vw)', maxHeight: '94vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 4 }}>
          <BuildingVisual type="vault" size={72} />
          {cellNumber !== null && (
            <div style={{ fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
          )}
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'stretch', flexWrap: 'wrap' }}>
          {/* Левая часть: сетка предметов */}
          <div style={{ flex: 1, minWidth: 300, background: 'rgba(14,20,16,0.6)', border: '1px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <select disabled style={{ flex: 1, padding: '4px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 12 }}>
                <option>Все</option>
              </select>
              <select disabled style={{ flex: 1, padding: '4px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 12 }}>
                <option>Любой уровень</option>
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6, justifyItems: 'center' }}>
              {Array.from({ length: 25 }).map((_, i) => emptySlot(i, 44))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, fontSize: 12, color: '#e8c547' }}>
              <span style={{ cursor: 'pointer' }} onClick={() => setItemPage(p => Math.max(1, p - 1))}>&lt;&lt;</span>
              <span style={{ cursor: 'pointer' }} onClick={() => setItemPage(p => Math.max(1, p - 1))}>&lt;</span>
              <span>{itemPage}</span>
              <span style={{ cursor: 'pointer' }} onClick={() => setItemPage(p => p + 1)}>&gt;</span>
              <span style={{ cursor: 'pointer' }} onClick={() => setItemPage(p => p + 1)}>&gt;&gt;</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginTop: 4 }}>
              <button onClick={soon} style={{ flex: 1, padding: '6px 8px', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 11, cursor: 'pointer' }}>Увеличить размер за 100</button>
              <button onClick={soon} style={{ flex: 1, padding: '6px 8px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 11, cursor: 'pointer' }}>Достать ЧЖ</button>
            </div>
          </div>

          {/* Правая часть: вкладки */}
          <div style={{ flex: 1, minWidth: 300, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', gap: 4 }}>
              {tabBtn('artifacts', 'Артефакты')}
              {tabBtn('sets', 'Комплекты')}
              {tabBtn('upgrade', 'Улучшение')}
            </div>

            <div style={{ flex: 1, background: 'rgba(14,20,16,0.6)', border: '1px solid #5c4522', borderRadius: 10, padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {tab === 'artifacts' && (
                <>
                  <div style={{ textAlign: 'center', fontSize: 13, color: '#c8b898' }}>Кредит: <span style={{ color: '#7ec8e3', fontWeight: 700 }}>0</span></div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6, justifyItems: 'center' }}>
                    {Array.from({ length: 15 }).map((_, i) => emptySlot('a' + i, 44))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginTop: 'auto' }}>
                    <button onClick={soon} style={{ flex: 1, padding: '6px 8px', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 11, cursor: 'pointer' }}>Обновить за 50</button>
                    <button onClick={soon} style={{ flex: 1, padding: '6px 8px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 11, cursor: 'pointer' }}>Достать ЧЖ</button>
                  </div>
                </>
              )}

              {tab === 'sets' && (
                <>
                  <div style={{ textAlign: 'center' }}>
                    <select disabled style={{ padding: '4px 10px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 12 }}>
                      <option>Мастер-исследователь [4 ур]</option>
                    </select>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, justifyItems: 'center' }}>
                    {Array.from({ length: 12 }).map((_, i) => emptySlot('s' + i, 44))}
                  </div>
                  <div style={{ textAlign: 'center', fontSize: 12, color: '#c8b898', marginTop: 'auto' }}>
                    Стоимость комплекта: <span style={{ color: '#ffe07a', fontWeight: 700 }}>—</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <button onClick={soon} style={{ padding: '6px 24px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>Купить</button>
                  </div>
                </>
              )}

              {tab === 'upgrade' && (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, justifyItems: 'center', padding: '6px 0' }}>
                    {Array.from({ length: 9 }).map((_, i) => (
                      <div key={'u' + i} style={{ width: 54, height: 54, borderRadius: 6, border: '2px solid #6b4f14', background: 'linear-gradient(180deg, #3a2414, #1e1208)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#a89878', boxShadow: 'inset 0 0 8px rgba(0,0,0,0.8)' }}>
                        0/0
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 'auto' }}>
                    <button onClick={soon} style={{ padding: '6px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>Усовершенствовать артефакт</button>
                    <button onClick={soon} style={{ padding: '6px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>Изменить улучшение</button>
                    <button onClick={soon} style={{ padding: '6px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>Сделать артефакт древним за 0</button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>ОК</button>
        </div>
      </div>
    </div>
  );
}

function SawmillEnterModal({
  level, cellNumber, workers, sawmillCount, city, onPrev, onNext, onClose, onChangeWorkers,
}: {
  level: number;
  cellNumber: number | null;
  workers: number;
  sawmillCount: number;
  city: City;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onChangeWorkers: (n: number) => void;
}) {
  const maxWorkers = 10 * level;
  const baseIncome = 15 + 3 * (level - 1);
  const [localWorkers, setLocalWorkers] = useState(workers);

  useEffect(() => { setLocalWorkers(workers); }, [workers]);

  const storageLimit = city?.storage_limit || 0;
  const woodOver = storageLimit > 0 && city.wood >= storageLimit;
  const income = woodOver
    ? 0
    : (maxWorkers > 0 && localWorkers > 0
        ? Math.floor(baseIncome * (localWorkers / maxWorkers))
        : 0);

  const arrowBtnStyle: React.CSSProperties = {
    width: 40, height: 40, background: 'transparent', border: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 0, cursor: 'pointer',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))',
  };

  const applyWorkers = () => { if (localWorkers !== workers) onChangeWorkers(localWorkers); };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(520px, 94vw)', boxShadow: '0 16px 50px rgba(0,0,0,0.9)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 18, margin: 0, textAlign: 'center' }}>Лесопилка · ур. {level}</h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          {sawmillCount > 1 && <button onClick={onPrev} title="Предыдущая лесопилка" style={arrowBtnStyle}><svg width="26" height="26" viewBox="0 0 24 24"><polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>}
          <BuildingVisual type="sawmill" size={100} />
          {sawmillCount > 1 && <button onClick={onNext} title="Следующая лесопилка" style={arrowBtnStyle}><svg width="26" height="26" viewBox="0 0 24 24"><polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>}
        </div>
        {cellNumber !== null && <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 13, marginTop: 4 }}>
          <span style={{ color: '#c8b898' }}>Добывает</span><img src={iconWood} alt="Дерево" draggable={false} style={{ width: 22, height: 22, objectFit: 'contain' }} /><span title={woodOver ? 'Склады переполнены' : undefined} style={{ color: woodOver ? '#ff5a4a' : '#7dff8a', fontWeight: 700 }}>{income}/час</span>
        </div>
        {woodOver && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#ffb0a0', fontWeight: 700 }}>
            Склады переполнены
          </div>
        )}
        <div style={{ marginTop: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}><span style={{ color: '#e8c547', fontWeight: 700 }}>Рабочие</span><span style={{ color: '#d8c8a8', fontWeight: 700 }}>{localWorkers} / {maxWorkers}</span></div>
          <input type="range" min={0} max={maxWorkers} value={localWorkers} onChange={(e) => setLocalWorkers(Number(e.target.value))} onMouseUp={applyWorkers} onTouchEnd={applyWorkers} onKeyUp={applyWorkers} style={{ width: '100%', accentColor: '#c9a227', cursor: 'pointer' }} />
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}><span style={{ color: '#7a6a4a' }}>Строители</span><span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span></div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}><button onClick={() => { applyWorkers(); onClose(); }} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>ОК</button></div>
      </div>
    </div>
  );
}


function QuarryEnterModal({
  level, cellNumber, workers, quarryCount, city, onPrev, onNext, onClose, onChangeWorkers,
}: {
  level: number;
  cellNumber: number | null;
  workers: number;
  quarryCount: number;
  city: City;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onChangeWorkers: (n: number) => void;
}) {
  const maxWorkers = 10 * level;
  const baseIncome = 15 + 3 * (level - 1);
  const [localWorkers, setLocalWorkers] = useState(workers);

  useEffect(() => { setLocalWorkers(workers); }, [workers]);

  const storageLimit = city?.storage_limit || 0;
  const stoneOver = storageLimit > 0 && city.stone >= storageLimit;
  const income = stoneOver
    ? 0
    : (maxWorkers > 0 && localWorkers > 0
        ? Math.floor(baseIncome * (localWorkers / maxWorkers))
        : 0);

  const arrowBtnStyle: React.CSSProperties = {
    width: 40, height: 40, background: 'transparent', border: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 0, cursor: 'pointer',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))',
  };

  const applyWorkers = () => { if (localWorkers !== workers) onChangeWorkers(localWorkers); };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(520px, 94vw)', boxShadow: '0 16px 50px rgba(0,0,0,0.9)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 18, margin: 0, textAlign: 'center' }}>Карьер · ур. {level}</h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          {quarryCount > 1 && <button onClick={onPrev} title="Предыдущий карьер" style={arrowBtnStyle}><svg width="26" height="26" viewBox="0 0 24 24"><polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>}
          <BuildingVisual type="quarry" size={100} />
          {quarryCount > 1 && <button onClick={onNext} title="Следующий карьер" style={arrowBtnStyle}><svg width="26" height="26" viewBox="0 0 24 24"><polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>}
        </div>
        {cellNumber !== null && <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 13, marginTop: 4 }}>
          <span style={{ color: '#c8b898' }}>Добывает</span><img src={iconStone} alt="Камень" draggable={false} style={{ width: 22, height: 22, objectFit: 'contain' }} /><span title={stoneOver ? 'Склады переполнены' : undefined} style={{ color: stoneOver ? '#ff5a4a' : '#7dff8a', fontWeight: 700 }}>{income}/час</span>
        </div>
        {stoneOver && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#ffb0a0', fontWeight: 700 }}>
            Склады переполнены
          </div>
        )}
        <div style={{ marginTop: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}><span style={{ color: '#e8c547', fontWeight: 700 }}>Рабочие</span><span style={{ color: '#d8c8a8', fontWeight: 700 }}>{localWorkers} / {maxWorkers}</span></div>
          <input type="range" min={0} max={maxWorkers} value={localWorkers} onChange={(e) => setLocalWorkers(Number(e.target.value))} onMouseUp={applyWorkers} onTouchEnd={applyWorkers} onKeyUp={applyWorkers} style={{ width: '100%', accentColor: '#c9a227', cursor: 'pointer' }} />
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}><span style={{ color: '#7a6a4a' }}>Строители</span><span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span></div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}><button onClick={() => { applyWorkers(); onClose(); }} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>ОК</button></div>
      </div>
    </div>
  );
}

function GoldmineEnterModal({
  level, cellNumber, workers, goldmineCount, city, onPrev, onNext, onClose, onChangeWorkers,
}: {
  level: number;
  cellNumber: number | null;
  workers: number;
  goldmineCount: number;
  city: City;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onChangeWorkers: (n: number) => void;
}) {
  const maxWorkers = 10 * level;
  const baseIncome = 45 + 9 * (level - 1);
  const [localWorkers, setLocalWorkers] = useState(workers);

  useEffect(() => { setLocalWorkers(workers); }, [workers]);

  const storageLimit = city?.storage_limit || 0;
  const goldOver = storageLimit > 0 && city.gold >= storageLimit;

  const income = goldOver
    ? 0
    : (maxWorkers > 0 && localWorkers > 0
        ? Math.floor(baseIncome * (localWorkers / maxWorkers))
        : 0);

  const arrowBtnStyle: React.CSSProperties = {
    width: 40, height: 40, background: 'transparent', border: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 0, cursor: 'pointer',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))',
  };

  const applyWorkers = () => { if (localWorkers !== workers) onChangeWorkers(localWorkers); };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(520px, 94vw)', boxShadow: '0 16px 50px rgba(0,0,0,0.9)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 18, margin: 0, textAlign: 'center' }}>Золотая шахта · ур. {level}</h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          {goldmineCount > 1 && <button onClick={onPrev} title="Предыдущая золотая шахта" style={arrowBtnStyle}><svg width="26" height="26" viewBox="0 0 24 24"><polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>}
          <BuildingVisual type="goldmine" size={100} />
          {goldmineCount > 1 && <button onClick={onNext} title="Следующая золотая шахта" style={arrowBtnStyle}><svg width="26" height="26" viewBox="0 0 24 24"><polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>}
        </div>
        {cellNumber !== null && <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 13, marginTop: 4 }}>
          <span style={{ color: '#c8b898' }}>Добывает</span><img src={iconGold} alt="Золото" draggable={false} style={{ width: 22, height: 22, objectFit: 'contain' }} />
          <span title={goldOver ? 'Склады переполнены' : undefined} style={{ color: goldOver ? '#ff5a4a' : '#7dff8a', fontWeight: 700 }}>{income}/час</span>
        </div>
        {goldOver && <div style={{ textAlign: 'center', fontSize: 12, color: '#ffb0a0', fontWeight: 700 }}>Склады переполнены</div>}
        <div style={{ marginTop: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}><span style={{ color: '#e8c547', fontWeight: 700 }}>Рабочие</span><span style={{ color: '#d8c8a8', fontWeight: 700 }}>{localWorkers} / {maxWorkers}</span></div>
          <input type="range" min={0} max={maxWorkers} value={localWorkers} onChange={(e) => setLocalWorkers(Number(e.target.value))} onMouseUp={applyWorkers} onTouchEnd={applyWorkers} onKeyUp={applyWorkers} style={{ width: '100%', accentColor: '#c9a227', cursor: 'pointer' }} />
        </div>
        <div><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}><span style={{ color: '#7a6a4a' }}>Строители</span><span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span></div><input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} /></div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}><button onClick={() => { applyWorkers(); onClose(); }} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>ОК</button></div>
      </div>
    </div>
  );
}

function FarmEnterModal({
  level, cellNumber, workers, farmCount, city, onPrev, onNext, onClose, onChangeWorkers,
}: {
  level: number;
  cellNumber: number | null;
  workers: number;
  farmCount: number;
  city: City;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onChangeWorkers: (n: number) => void;
}) {
  const maxWorkers = 10 * level;
  const baseIncome = 15 + 5 * (level - 1);
  const [localWorkers, setLocalWorkers] = useState(workers);

  useEffect(() => { setLocalWorkers(workers); }, [workers]);

  const storageLimit = city?.storage_limit || 0;
  const foodLimit = Math.floor(storageLimit * 0.3);
  const foodOver = foodLimit > 0 && city.food >= foodLimit;

  const income = foodOver
    ? 0
    : (maxWorkers > 0 && localWorkers > 0
        ? Math.floor(baseIncome * (localWorkers / maxWorkers))
        : 0);

  const arrowBtnStyle: React.CSSProperties = {
    width: 40, height: 40, background: 'transparent', border: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 0, cursor: 'pointer',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))',
  };

  const applyWorkers = () => { if (localWorkers !== workers) onChangeWorkers(localWorkers); };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(520px, 94vw)', boxShadow: '0 16px 50px rgba(0,0,0,0.9)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 18, margin: 0, textAlign: 'center' }}>Ферма · ур. {level}</h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          {farmCount > 1 && (
            <button onClick={onPrev} title="Предыдущая ферма" style={arrowBtnStyle}>
              <svg width="26" height="26" viewBox="0 0 24 24"><polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" /></svg>
            </button>
          )}
          <BuildingVisual type="farm" size={100} />
          {farmCount > 1 && (
            <button onClick={onNext} title="Следующая ферма" style={arrowBtnStyle}>
              <svg width="26" height="26" viewBox="0 0 24 24"><polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" /></svg>
            </button>
          )}
        </div>

        {cellNumber !== null && <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 13, marginTop: 4 }}>
          <span style={{ color: '#c8b898' }}>Добывает</span>
          <img src={iconFood} alt="Еда" draggable={false} style={{ width: 22, height: 22, objectFit: 'contain' }} />
          <span title={foodOver ? 'Склады переполнены' : undefined} style={{ color: foodOver ? '#ff5a4a' : '#7dff8a', fontWeight: 700 }}>{income}/час</span>
        </div>

        {foodOver && <div style={{ textAlign: 'center', fontSize: 12, color: '#ffb0a0', fontWeight: 700 }}>Склады переполнены</div>}

        <div style={{ marginTop: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Рабочие</span>
            <span style={{ color: '#d8c8a8', fontWeight: 700 }}>{localWorkers} / {maxWorkers}</span>
          </div>
          <input type="range" min={0} max={maxWorkers} value={localWorkers} onChange={(e) => setLocalWorkers(Number(e.target.value))} onMouseUp={applyWorkers} onTouchEnd={applyWorkers} onKeyUp={applyWorkers} style={{ width: '100%', accentColor: '#c9a227', cursor: 'pointer' }} />
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={() => { applyWorkers(); onClose(); }} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>ОК</button>
        </div>
      </div>
    </div>
  );
}

function SteelmineEnterModal({
  level, cellNumber, workers, steelmineCount, city, onPrev, onNext, onClose, onChangeWorkers,
}: {
  level: number;
  cellNumber: number | null;
  workers: number;
  steelmineCount: number;
  city: City;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onChangeWorkers: (n: number) => void;
}) {
  const maxWorkers = 10 * level;
  const baseIncome = 6 + 5 * (level - 1);
  const [localWorkers, setLocalWorkers] = useState(workers);

  useEffect(() => { setLocalWorkers(workers); }, [workers]);

  const storageLimit = city?.storage_limit || 0;
  const steelLimit = Math.floor(storageLimit * 0.3);
  const steelOver = steelLimit > 0 && (city.steel || 0) >= steelLimit;

  const income = steelOver
    ? 0
    : (maxWorkers > 0 && localWorkers > 0
        ? Math.floor(baseIncome * (localWorkers / maxWorkers))
        : 0);

  const arrowBtnStyle: React.CSSProperties = {
    width: 40, height: 40, background: 'transparent', border: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 0, cursor: 'pointer',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))',
  };

  const applyWorkers = () => { if (localWorkers !== workers) onChangeWorkers(localWorkers); };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(520px, 94vw)', boxShadow: '0 16px 50px rgba(0,0,0,0.9)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 18, margin: 0, textAlign: 'center' }}>
            Стальная шахта · ур. {level}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          {steelmineCount > 1 && (
            <button onClick={onPrev} title="Предыдущая стальная шахта" style={arrowBtnStyle}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="steelmine" size={100} />
          {steelmineCount > 1 && (
            <button onClick={onNext} title="Следующая стальная шахта" style={arrowBtnStyle}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 13, marginTop: 4 }}>
          <span style={{ color: '#c8b898' }}>Добывает</span>
          <img src={iconSteel} alt="Сталь" draggable={false} style={{ width: 22, height: 22, objectFit: 'contain' }} />
          <span title={steelOver ? 'Склады переполнены' : undefined} style={{ color: steelOver ? '#ff5a4a' : '#7dff8a', fontWeight: 700 }}>{income}/час</span>
        </div>

        {steelOver && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#ffb0a0', fontWeight: 700 }}>
            Склады переполнены
          </div>
        )}

        <div style={{ marginTop: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Рабочие</span>
            <span style={{ color: '#d8c8a8', fontWeight: 700 }}>{localWorkers} / {maxWorkers}</span>
          </div>
          <input type="range" min={0} max={maxWorkers} value={localWorkers} onChange={(e) => setLocalWorkers(Number(e.target.value))} onMouseUp={applyWorkers} onTouchEnd={applyWorkers} onKeyUp={applyWorkers} style={{ width: '100%', accentColor: '#c9a227', cursor: 'pointer' }} />
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={() => { applyWorkers(); onClose(); }} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}



function FortificationEnterModal({
  level, cellNumber, fortCount, onPrev, onNext, onClose,
}: {
  level: number;
  cellNumber: number | null;
  fortCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}) {
  const defense = 1 + level;
  const losses = 30 * level;

  const arrowBtnStyle: React.CSSProperties = {
    width: 40, height: 40, background: 'transparent', border: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 0, cursor: 'pointer',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))',
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(520px, 94vw)', boxShadow: '0 16px 50px rgba(0,0,0,0.9)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 18, margin: 0, textAlign: 'center' }}>
            Укрепление · ур. {level}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          {fortCount > 1 && (
            <button onClick={onPrev} title="Предыдущее укрепление" style={arrowBtnStyle}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="fortification" size={100} />
          {fortCount > 1 && (
            <button onClick={onNext} title="Следующее укрепление" style={arrowBtnStyle}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center', marginTop: 4, fontSize: 13 }}>
          <div style={{ color: '#d8c8a8' }}>
            Потери противника: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{losses} войск</span>
          </div>
          <div style={{ color: '#d8c8a8', display: 'flex', alignItems: 'center', gap: 6 }}>
            Защита гарнизона:
            <img src={icoDefense} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>+{defense}</span>
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function TowerEnterModal({
  level, cellNumber, towerCount, onPrev, onNext, onClose,
}: {
  level: number;
  cellNumber: number | null;
  towerCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}) {
  const mins = [600, 1100, 2000, 3200, 4800, 7000, 10000];
  const maxs = [700, 1200, 2500, 3900, 5800, 8500, 12000];
  const idx = Math.max(0, Math.min(6, level - 1));
  const atkMin = mins[idx];
  const atkMax = maxs[idx];

  const arrowBtnStyle: React.CSSProperties = {
    width: 40, height: 40, background: 'transparent', border: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 0, cursor: 'pointer',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))',
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(520px, 94vw)', boxShadow: '0 16px 50px rgba(0,0,0,0.9)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 18, margin: 0, textAlign: 'center' }}>Башня · ур. {level}</h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          {towerCount > 1 && <button onClick={onPrev} title="Предыдущая башня" style={arrowBtnStyle}><svg width="26" height="26" viewBox="0 0 24 24"><polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>}
          <BuildingVisual type="tower" size={100} />
          {towerCount > 1 && <button onClick={onNext} title="Следующая башня" style={arrowBtnStyle}><svg width="26" height="26" viewBox="0 0 24 24"><polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>}
        </div>
        {cellNumber !== null && <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 4, fontSize: 14 }}>
          <img src={icoAttack} alt="" draggable={false} style={{ width: 20, height: 20, objectFit: 'contain' }} />
          <span style={{ color: '#ffe07a', fontWeight: 700 }}>{atkMin} - {atkMax}</span>
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}><span style={{ color: '#7a6a4a' }}>Строители</span><span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span></div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}><button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>ОК</button></div>
      </div>
    </div>
  );
}

function MagicBastionEnterModal({
  level, cellNumber, bastionCount, army, onPrev, onNext, onClose,
}: {
  level: number;
  cellNumber: number | null;
  bastionCount: number;
  army: Army[];
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}) {
  const pct = MAGIC_BASTION_PCT[Math.max(0, Math.min(6, level - 1))] || 100;
  // shelter_count находится в убежище и не входит в городский гарнизон.
  const garrisonAttack = (army || []).reduce((sum, a) => {
    const st = UNIT_STATS[a.unit_type as UnitKey];
    const inCity = Math.max(0, (a.count || 0) - (a.shelter_count || 0));
    return sum + (st ? st.attack * inCity : 0);
  }, 0);
  const attack = Math.floor(garrisonAttack * pct / 100);

  const arrowBtnStyle: React.CSSProperties = {
    width: 40, height: 40, background: 'transparent', border: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 0, cursor: 'pointer',
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))',
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(520px, 94vw)', boxShadow: '0 16px 50px rgba(0,0,0,0.9)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 18, margin: 0, textAlign: 'center' }}>Магический бастион · ур. {level}</h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          {bastionCount > 1 && <button onClick={onPrev} title="Предыдущий магический бастион" style={arrowBtnStyle}><svg width="26" height="26" viewBox="0 0 24 24"><polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>}
          <BuildingVisual type="magic_bastion" size={100} />
          {bastionCount > 1 && <button onClick={onNext} title="Следующий магический бастион" style={arrowBtnStyle}><svg width="26" height="26" viewBox="0 0 24 24"><polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>}
        </div>
        {cellNumber !== null && <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>}
        <div title={`Уровень ${level} ⚔ ${attack} (${pct}%)`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 4, fontSize: 14, cursor: 'help' }}>
          <img src={icoAttack} alt="" draggable={false} style={{ width: 20, height: 20, objectFit: 'contain' }} />
          <span style={{ color: '#ffe07a', fontWeight: 700 }}>{attack}</span>
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}><span style={{ color: '#7a6a4a' }}>Строители</span><span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span></div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}><button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>ОК</button></div>
      </div>
    </div>
  );
}

function WatchYardEnterModal({
  info, lvl, city, training, now, buildingId, trainedCount,
  cellNumber, watchYardCount, onPrev, onNext,
  onClose, onTrain,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  training: TrainingRow[];
  now: number;
  buildingId: number;
  trainedCount: number;
  cellNumber: number | null;
  watchYardCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onTrain: (count: number, builders: number) => Promise<void>;
}) {
  const rule = { gold: 300, population: 20, needed: 0, baseTime: 10800, levelTimes: [10800, 9000, 7200, 5400, 3600, 3000, 2400] };
  const limits = [10, 15, 20, 25, 30, 40, 50];
  const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const limit = limits[Math.max(0, Math.min(6, lvl - 1))];
  const prepared = trainedCount;
  const myQueue = training.filter(q => q.unit_type === 'watchman' && (q.building_id ?? 0) === buildingId);
  const inQueue = myQueue.reduce((s, q) => s + q.count, 0);
  const queueEnd = myQueue.length > 0 ? Math.max(...myQueue.map(q => new Date(q.ends_at).getTime())) : 0;
  const totalRemainMs = Math.max(0, queueEnd - now);
  const stepMs = (rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime) * 1000;
  const nextMs = Math.min(totalRemainMs, stepMs);
  const free = Math.max(0, limit - prepared - inQueue);

  const safeCount = Math.max(1, Math.min(count, Math.max(1, free)));
  useEffect(() => {
    setCount(Math.max(1, free));
  }, [free]);

  const baseTime = rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime;
  const totalGold = rule.gold * safeCount;
  const totalPop = rule.population * safeCount;
  const totalTime = baseTime;

  const fmt = (sec: number) => {
    const s = Math.max(0, Math.round(sec));
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

  const order = async () => {
    if (busy) return;
    setErr('');
    if (free <= 0) { setErr('Лимит дозорных исчерпан'); return; }
    if (city.gold < totalGold) { setErr('Не хватает золота'); return; }
    if (city.population < totalPop) { setErr('Не хватает населения'); return; }
    setBusy(true);
    try { await onTrain(safeCount, 0); setCount(1); }
    catch (e: any) { setErr(e?.message || 'Ошибка'); }
    setBusy(false);
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(720px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        {err && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{err}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 4 }}>
          {watchYardCount > 1 && (
            <button onClick={onPrev} title="Предыдущий двор дозорных" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="watch_yard" size={80} />
          {watchYardCount > 1 && (
            <button onClick={onNext} title="Следующий двор дозорных" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ width: 120, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <img src={unitWatchmanImg} alt="Дозорный" draggable={false} style={{ width: 64, height: 64, objectFit: 'contain' }} />
            <div style={{ fontSize: 13, color: '#ffe07a', fontWeight: 700 }}>{UNIT_NAMES.watchman.name}</div>
            <div style={{ fontSize: 11, color: '#a89878' }}>{prepared}/{limit}</div>
          </div>

          <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#c8b898', minWidth: 84 }}>Количество</span>
              <input
                type="number"
                min={1}
                max={Math.max(1, free)}
                value={safeCount}
                onChange={(e) => setCount(Math.max(1, Math.min(free || 1, Number(e.target.value) || 1)))}
                disabled={free <= 0}
                style={{ width: 70, padding: '6px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 13 }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>за</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconGold} alt="Золото" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalGold}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconPopulation} alt="Население" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalPop}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Время</span>
              <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalTime)}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <button
                onClick={order}
                disabled={busy}
                style={{
                  padding: '8px 22px',
                  background: 'linear-gradient(180deg, #f5d76e, #b8860b)',
                  color: '#1a1410',
                  border: '2px solid #c9a227',
                  borderRadius: 8,
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: busy ? 'wait' : 'pointer',
                  opacity: busy ? 0.7 : 1,
                }}
              >
                {busy ? '...' : 'Заказать'}
              </button>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, flexWrap: 'wrap' }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Тренируются</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(nextMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>следующий</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalRemainMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>все</span>
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{inQueue}</span>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function DiscoveryAcademyEnterModal({
  info, lvl, city, training, now, buildingId, trainedCount,
  cellNumber, academyCount, researchActive, researchSpeed, researchUnderground,
  onPrev, onNext, onClose, onTrain, onToggleResearch, onChangeSpeed, onChangeUnderground,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  training: TrainingRow[];
  now: number;
  buildingId: number;
  trainedCount: number;
  cellNumber: number | null;
  academyCount: number;
  researchActive: boolean;
  researchSpeed: string;
  researchUnderground: boolean;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onTrain: (count: number, builders: number) => Promise<void>;
  onToggleResearch: () => void;
  onChangeSpeed: (speed: string) => void;
  onChangeUnderground: (underground: boolean) => void;
}) {
  const rule = { gold: 10, food: 250, population: 50, needed: 0, baseTime: 5400, levelTimes: [5400, 4800, 4200, 3600, 3000, 2400, 1800] };
  const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const limit = lvl;
  const prepared = trainedCount;
  const myQueue = training.filter(q => q.unit_type === 'researcher' && (q.building_id ?? 0) === buildingId);
  const inQueue = myQueue.reduce((s, q) => s + q.count, 0);
  const queueEnd = myQueue.length > 0 ? Math.max(...myQueue.map(q => new Date(q.ends_at).getTime())) : 0;
  const totalRemainMs = Math.max(0, queueEnd - now);
  const stepMs = (rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime) * 1000;
  const nextMs = Math.min(totalRemainMs, stepMs);
  const free = Math.max(0, limit - prepared - inQueue);

  const safeCount = Math.max(1, Math.min(count, Math.max(1, free)));
  useEffect(() => {
    setCount(Math.max(1, free));
  }, [free]);

  const baseTime = rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime;
  const totalGold = rule.gold * safeCount;
  const totalFood = rule.food * safeCount;
  const totalPop = rule.population * safeCount;
  const totalTime = baseTime;

  const fmt = (sec: number) => {
    const s = Math.max(0, Math.round(sec));
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

  const order = async () => {
    if (busy) return;
    setErr('');
    if (free <= 0) { setErr('Лимит исследователей исчерпан'); return; }
    if (city.gold < totalGold) { setErr('Не хватает золота'); return; }
    if (city.food < totalFood) { setErr('Не хватает еды'); return; }
    if (city.population < totalPop) { setErr('Не хватает населения'); return; }
    setBusy(true);
    try { await onTrain(safeCount, 0); setCount(1); }
    catch (e: any) { setErr(e?.message || 'Ошибка'); }
    setBusy(false);
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(760px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        {err && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{err}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 4 }}>
          {academyCount > 1 && (
            <button onClick={onPrev} title="Предыдущая академия" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="discovery_academy" size={80} />
          {academyCount > 1 && (
            <button onClick={onNext} title="Следующая академия" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ width: 130, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <img src={unitResearcherImg} alt="Исследователь" draggable={false} style={{ width: 64, height: 64, objectFit: 'contain' }} />
            <div style={{ fontSize: 13, color: '#ffe07a', fontWeight: 700 }}>{UNIT_NAMES.researcher.name}</div>
            <div style={{ fontSize: 11, color: '#a89878' }}>{prepared}/{limit}</div>
            <button
              onClick={() => alert('Длительность миссии — в разработке.')}
              title="Длительность миссии (скоро)"
              style={{ width: 44, height: 44, background: 'linear-gradient(180deg, #3a2a18, #1f1408)', border: '2px solid #c9a227', borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 2px 6px rgba(0,0,0,0.7)' }}
            >
              <img src={iconResearchDuration} alt="" draggable={false} style={{ width: 32, height: 32, objectFit: 'contain' }} />
            </button>
          </div>

          <div style={{ flex: 1, minWidth: 280, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#c8b898', minWidth: 84 }}>Количество</span>
              <input
                type="number"
                min={1}
                max={Math.max(1, free)}
                value={safeCount}
                onChange={(e) => setCount(Math.max(1, Math.min(free || 1, Number(e.target.value) || 1)))}
                disabled={free <= 0}
                style={{ width: 70, padding: '6px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 13 }}
              />
              <button
                onClick={order}
                disabled={busy}
                style={{
                  padding: '6px 16px',
                  background: 'linear-gradient(180deg, #f5d76e, #b8860b)',
                  color: '#1a1410',
                  border: '2px solid #c9a227',
                  borderRadius: 8,
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: busy ? 'wait' : 'pointer',
                  opacity: busy ? 0.7 : 1,
                }}
              >
                {busy ? '...' : 'Заказать'}
              </button>
              <button
                onClick={() => alert('Автоисследование — в разработке.')}
                title="Настройки автоисследования (скоро)"
                style={{ width: 32, height: 32, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))', marginLeft: 'auto' }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffe07a" strokeWidth="2" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>за</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconGold} alt="Золото" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalGold}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconFood} alt="Еда" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalFood}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconPopulation} alt="Население" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalPop}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Время</span>
              <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalTime)}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 13 }}>
              <button
                title="Сундучок (скоро)"
                onClick={() => alert('Скоро.')}
                style={{ width: 40, height: 40, background: 'linear-gradient(180deg, #3a2a18, #1f1408)', border: '2px solid #c9a227', borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 2px 6px rgba(0,0,0,0.7)' }}
              >
                <img src={iconResearchChest} alt="" draggable={false} style={{ width: 26, height: 26, objectFit: 'contain' }} />
              </button>

              <span style={{ color: '#c8b898' }}>— / —</span>

              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: researchActive ? '#8a7a5a' : '#d8c8a8', cursor: researchActive ? 'not-allowed' : 'pointer', opacity: researchActive ? 0.6 : 1 }}>
                <input
                  type="checkbox"
                  checked={researchUnderground}
                  disabled={researchActive}
                  onChange={(e) => onChangeUnderground(e.target.checked)}
                  style={{ cursor: researchActive ? 'not-allowed' : 'pointer', accentColor: '#c9a227', width: 16, height: 16 }}
                />
                Подземелье
              </label>

              <select
                value={researchSpeed}
                onChange={(e) => onChangeSpeed(e.target.value)}
                style={{ padding: '4px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 13 }}
              >
                <option value="slow">Медленно</option>
                <option value="normal">Нормально</option>
                <option value="fast">Быстро</option>
              </select>

              <button
                onClick={onToggleResearch}
                title={researchActive ? 'Остановить исследования' : 'Начать исследования'}
                style={{
                  padding: '6px 16px',
                  background: researchActive ? 'linear-gradient(180deg, #e06a5a, #7a2a20)' : 'linear-gradient(180deg, #8fd18f, #4a7fb8)',
                  color: researchActive ? '#fff' : '#0a1a10',
                  border: '2px solid ' + (researchActive ? '#ffb0a0' : '#7ec8e3'),
                  borderRadius: 8,
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                }}
              >
                {researchActive ? 'Остановить' : 'Начать'}
              </button>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, flexWrap: 'wrap' }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Тренируются</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(nextMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>следующий</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalRemainMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>все</span>
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{inQueue}</span>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function ConstructionAcademyEnterModal({
  info, lvl, city, training, now, buildingId, trainedCount,
  cellNumber, onClose, onTrain,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  training: TrainingRow[];
  now: number;
  buildingId: number;
  trainedCount: number;
  cellNumber: number | null;
  onClose: () => void;
  onTrain: (count: number, builders: number) => Promise<void>;
}) {
  const rule = { gold: 1000, wood: 1000, stone: 1000, population: 200, baseTime: 259200 };
  const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const limit = 1;
  const prepared = trainedCount;
  const myQueue = training.filter(q => q.unit_type === 'builder' && (q.building_id ?? 0) === buildingId);
  const inQueue = myQueue.reduce((s, q) => s + q.count, 0);
  const queueEnd = myQueue.length > 0 ? Math.max(...myQueue.map(q => new Date(q.ends_at).getTime())) : 0;
  const totalRemainMs = Math.max(0, queueEnd - now);
  const nextMs = Math.min(totalRemainMs, rule.baseTime * 1000);
  const free = Math.max(0, limit - prepared - inQueue);

  const safeCount = Math.max(1, Math.min(count, Math.max(1, free)));
  useEffect(() => {
    setCount(Math.max(1, free));
  }, [free]);

  const totalGold = rule.gold * safeCount;
  const totalWood = rule.wood * safeCount;
  const totalStone = rule.stone * safeCount;
  const totalPop = rule.population * safeCount;
  const totalTime = rule.baseTime;

  const fmt = (sec: number) => {
    const s = Math.max(0, Math.round(sec));
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

  const order = async () => {
    if (busy) return;
    setErr('');
    if (free <= 0) { setErr('Лимит застройщиков исчерпан'); return; }
    if (city.gold < totalGold) { setErr('Не хватает золота'); return; }
    if (city.wood < totalWood) { setErr('Не хватает дерева'); return; }
    if (city.stone < totalStone) { setErr('Не хватает камня'); return; }
    if (city.population < totalPop) { setErr('Не хватает населения'); return; }
    setBusy(true);
    try { await onTrain(safeCount, 0); setCount(1); }
    catch (e: any) { setErr(e?.message || 'Ошибка'); }
    setBusy(false);
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(720px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        {err && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{err}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <BuildingVisual type="construction_academy" size={80} />
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ width: 120, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <img src={unitBuilderImg} alt="Застройщик" draggable={false} style={{ width: 64, height: 64, objectFit: 'contain' }} />
            <div style={{ fontSize: 13, color: '#ffe07a', fontWeight: 700 }}>{UNIT_NAMES.builder.name}</div>
            <div style={{ fontSize: 11, color: '#a89878' }}>{prepared}/{limit}</div>
          </div>

          <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#c8b898', minWidth: 84 }}>Количество</span>
              <input
                type="number"
                min={1}
                max={Math.max(1, free)}
                value={safeCount}
                onChange={(e) => setCount(Math.max(1, Math.min(free || 1, Number(e.target.value) || 1)))}
                disabled={free <= 0}
                style={{ width: 70, padding: '6px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 13 }}
              />
              <button
                onClick={order}
                disabled={busy}
                style={{
                  padding: '6px 16px',
                  background: 'linear-gradient(180deg, #f5d76e, #b8860b)',
                  color: '#1a1410',
                  border: '2px solid #c9a227',
                  borderRadius: 8,
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: busy ? 'wait' : 'pointer',
                  opacity: busy ? 0.7 : 1,
                }}
              >
                {busy ? '...' : 'Заказать'}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>за</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconGold} alt="Золото" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalGold}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconWood} alt="Дерево" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalWood}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconStone} alt="Камень" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalStone}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconPopulation} alt="Население" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalPop}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Время</span>
              <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalTime)}</span>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, flexWrap: 'wrap' }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Тренируются</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(nextMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>следующий</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalRemainMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>все</span>
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{inQueue}</span>
            <button
              title="Завершить сейчас"
              onClick={() => alert('Магазин — скоро.')}
              style={{ width: 34, height: 34, background: 'linear-gradient(180deg, #3a2a18, #1f1408)', border: '2px solid #c9a227', borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 2px 6px rgba(0,0,0,0.7)' }}
            >
              <img src={iconResearchChest} alt="" draggable={false} style={{ width: 22, height: 22, objectFit: 'contain' }} />
            </button>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function DungeonEnterModal({
  level, cellNumber, prisoners, onClose,
}: {
  level: number;
  cellNumber: number | null;
  prisoners: any[];
  onClose: () => void;
}) {
  const mult = DUNGEON_CAPTURE_MULT[Math.max(0, Math.min(6, level - 1))] || 1;
  const list = Array.isArray(prisoners) ? prisoners : [];

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(520px, 94vw)', boxShadow: '0 16px 50px rgba(0,0,0,0.9)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 18, margin: 0, textAlign: 'center' }}>
            Казематы · ур. {level}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <BuildingVisual type="dungeon" size={100} />
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ textAlign: 'center', fontSize: 13, color: '#e8e0c8' }}>
          Шанс захвата героя: % от потерь противника x{mult}
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, minHeight: 120, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {list.length === 0 ? (
            <div style={{ textAlign: 'center', fontSize: 14, color: '#d8c8a8', fontWeight: 700, padding: '16px 0' }}>
              Нет пленных героев
            </div>
          ) : (
            list.map((p: any, idx: number) => (
              <div key={idx} style={{ display: 'flex', gap: 12, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: 10 }}>
                <div style={{ width: 64, height: 64, borderRadius: 6, border: '2px solid #c9a227', background: 'radial-gradient(circle at 50% 35%, #3a3a3a, #1a1a1a 85%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32 }}>👤</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#ffe07a' }}>{p.name || 'Пленный герой'}</div>
                  <div style={{ fontSize: 12, color: '#c8b898' }}>{p.title || 'Герой'}</div>
                  <div style={{ fontSize: 12, color: '#d8c8a8', marginTop: 4 }}>
                    Владелец героя: <span style={{ color: '#7ec8e3', fontWeight: 700 }}>{p.owner || 'Неизвестно'}</span>
                  </div>
                  <div style={{ fontSize: 12, color: '#d8c8a8', marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                    Выкуп:
                    <img src={iconWood} alt="" style={{ width: 14, height: 14, objectFit: 'contain' }} /> <span style={{ color: '#7dff8a', fontWeight: 700 }}>{p.ransomWood || 450000}</span>
                    <img src={iconStone} alt="" style={{ width: 14, height: 14, objectFit: 'contain' }} /> <span style={{ color: '#7dff8a', fontWeight: 700 }}>{p.ransomStone || 450000}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function TavernEnterModal({
  info, lvl, cellNumber, onClose,
}: {
  info: BuildingInfo;
  lvl: number;
  cellNumber: number | null;
  onClose: () => void;
}) {
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(720px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          <BuildingVisual type="tavern" size={80} />
          <button
            title="Глобальные новости"
            onClick={() => alert('Глобальные новости — в разработке.')}
            style={{ width: 44, height: 44, background: 'linear-gradient(180deg, #3a2a18, #1f1408)', border: '2px solid #c9a227', borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 2px 6px rgba(0,0,0,0.7)' }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffe07a" strokeWidth="2" strokeLinejoin="round">
              <path d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
              <path d="M8 8h8M8 12h8M8 16h5" />
            </svg>
          </button>
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', gap: 20, flexWrap: 'wrap', marginTop: 4 }}>
          {[0, 1].map((i) => (
            <div key={i} style={{ width: 150, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 100, height: 120, borderRadius: 8, border: '2px solid #c9a227', background: 'radial-gradient(circle at 50% 35%, #3a3a3a, #1a1a1a 85%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 42, color: '#6a6a6a' }}>
                👤
              </div>
              <div style={{ fontSize: 12, color: '#c8b898' }}>Стоимость найма</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconGold} alt="Золото" draggable={false} style={{ width: 16, height: 16, objectFit: 'contain' }} />
                50000
              </div>
              <button
                disabled
                title="Достигнут лимит нанятых героев согласно науке"
                style={{ padding: '6px 16px', background: '#2a2018', color: '#6a5a3a', border: '2px solid #4a3a26', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 13, cursor: 'not-allowed', opacity: 0.7 }}
              >
                Нанять
              </button>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
          <button
            onClick={() => alert('Скоро.')}
            style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
          >
            Пригласить других
          </button>
          <span style={{ fontSize: 13, color: '#c8b898' }}>за</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
            <img src={iconCrystal} alt="Кристаллы" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
            10
          </span>
          <button
            onClick={() => alert('Магазин — скоро.')}
            style={{ padding: '8px 18px', background: 'rgba(60,40,20,0.8)', color: '#e8c547', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
          >
            Купить кристаллы
          </button>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function MonasteryEnterModal({
  info, lvl, city, training, now, buildingId,
  cellNumber, monasteryCount, onPrev, onNext,
  onClose, onTrain,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  training: TrainingRow[];
  now: number;
  buildingId: number;
  cellNumber: number | null;
  monasteryCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onTrain: (count: number, builders: number) => Promise<void>;
}) {
  const rule = { gold: 48, food: 360, steel: 56, population: 16, baseTime: 27000, levelTimes: [27000, 24600, 22200, 19800, 17400, 15000, 12600] };
  const queueLimits = [3, 5, 10, 15, 25, 35, 50];
  const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const limit = queueLimits[Math.max(0, Math.min(6, lvl - 1))];
  const myQueue = training.filter(q => q.unit_type === 'monk' && (q.building_id ?? 0) === buildingId);
  const inQueue = myQueue.reduce((s, q) => s + q.count, 0);
  const queueEnd = myQueue.length > 0 ? Math.max(...myQueue.map(q => new Date(q.ends_at).getTime())) : 0;
  const totalRemainMs = Math.max(0, queueEnd - now);
  const stepMs = (rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime) * 1000;
  const nextMs = Math.min(totalRemainMs, stepMs);
  const free = Math.max(0, limit - inQueue);

  const safeCount = Math.max(1, Math.min(count, Math.max(1, free)));
  useEffect(() => {
    setCount(Math.max(1, free));
  }, [free]);

  const baseTime = rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime;
  const totalGold = rule.gold * safeCount;
  const totalFood = rule.food * safeCount;
  const totalSteel = rule.steel * safeCount;
  const totalPop = rule.population * safeCount;
  const totalTime = baseTime;

  const fmt = (sec: number) => {
    const s = Math.max(0, Math.round(sec));
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

  const order = async () => {
    if (busy) return;
    setErr('');
    if (free <= 0) { setErr(`Нельзя тренировать более ${limit} Монахов`); return; }
    if (city.gold < totalGold) { setErr('Не хватает золота'); return; }
    if (city.food < totalFood) { setErr('Не хватает еды'); return; }
    if ((city.steel || 0) < totalSteel) { setErr('Не хватает стали'); return; }
    if (city.population < totalPop) { setErr('Не хватает населения'); return; }
    setBusy(true);
    try { await onTrain(safeCount, 0); setCount(1); }
    catch (e: any) { setErr(e?.message || 'Ошибка'); }
    setBusy(false);
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(760px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        {err && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{err}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 4 }}>
          {monasteryCount > 1 && (
            <button onClick={onPrev} title="Предыдущий монастырь" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="monastery" size={80} />
          {monasteryCount > 1 && (
            <button onClick={onNext} title="Следующий монастырь" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ width: 120, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <img src={unitMonkImg} alt="Монах" draggable={false} style={{ width: 64, height: 64, objectFit: 'contain' }} />
            <div style={{ fontSize: 13, color: '#ffe07a', fontWeight: 700 }}>{UNIT_NAMES.monk.name}</div>
          </div>

          <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#c8b898', minWidth: 84 }}>Количество</span>
              <input
                type="number"
                min={1}
                max={Math.max(1, free)}
                value={safeCount}
                onChange={(e) => setCount(Math.max(1, Math.min(free || 1, Number(e.target.value) || 1)))}
                disabled={free <= 0}
                style={{ width: 70, padding: '6px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 13 }}
              />
              <button
                onClick={order}
                disabled={busy || free <= 0}
                style={{
                  padding: '6px 16px',
                  background: (busy || free <= 0) ? '#3a2a18' : 'linear-gradient(180deg, #f5d76e, #b8860b)',
                  color: (busy || free <= 0) ? '#8a7a5a' : '#1a1410',
                  border: '2px solid #c9a227',
                  borderRadius: 8,
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: (busy || free <= 0) ? 'not-allowed' : 'pointer',
                  opacity: (busy || free <= 0) ? 0.6 : 1,
                }}
              >
                {busy ? '...' : 'Заказать'}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>за</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconGold} alt="Золото" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalGold}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconFood} alt="Еда" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalFood}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconSteel} alt="Сталь" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalSteel}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconPopulation} alt="Население" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalPop}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Время</span>
              <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalTime)}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Жалование</span>
              <span style={{ color: '#ffe07a', fontWeight: 700 }}>6.1/час</span>
            </div>

            {free <= 0 && (
              <div style={{ color: '#ff5a4a', fontSize: 13, fontWeight: 700 }}>
                Нельзя тренировать более {limit} Монахов
              </div>
            )}
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, flexWrap: 'wrap' }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Тренируются</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(nextMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>следующий</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalRemainMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>все</span>
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{inQueue}</span>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function ArcherBarracksEnterModal({
  info, lvl, city, training, now, buildingId,
  cellNumber, archerBarracksCount, onPrev, onNext,
  onClose, onTrain,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  training: TrainingRow[];
  now: number;
  buildingId: number;
  cellNumber: number | null;
  archerBarracksCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onTrain: (count: number, builders: number) => Promise<void>;
}) {
  const rule = { gold: 28, food: 20, steel: 28, population: 12, baseTime: 10800, levelTimes: [10800, 9600, 8400, 7200, 6000, 4800, 3600] };
  const queueLimits = [4, 8, 12, 18, 25, 35, 45];
  const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const limit = queueLimits[Math.max(0, Math.min(6, lvl - 1))];
  const myQueue = training.filter(q => q.unit_type === 'archer' && (q.building_id ?? 0) === buildingId);
  const inQueue = myQueue.reduce((s, q) => s + q.count, 0);
  const queueEnd = myQueue.length > 0 ? Math.max(...myQueue.map(q => new Date(q.ends_at).getTime())) : 0;
  const totalRemainMs = Math.max(0, queueEnd - now);
  const stepMs = (rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime) * 1000;
  const nextMs = Math.min(totalRemainMs, stepMs);
  const free = Math.max(0, limit - inQueue);

  const safeCount = Math.max(1, Math.min(count, Math.max(1, free)));
  useEffect(() => {
    setCount(Math.max(1, free));
  }, [free]);

  const baseTime = rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime;
  const totalGold = rule.gold * safeCount;
  const totalFood = rule.food * safeCount;
  const totalSteel = rule.steel * safeCount;
  const totalPop = rule.population * safeCount;
  const totalTime = baseTime;

  const fmt = (sec: number) => {
    const s = Math.max(0, Math.round(sec));
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

  const order = async () => {
    if (busy) return;
    setErr('');
    if (free <= 0) { setErr(`Нельзя тренировать более ${limit} Стрелков`); return; }
    if (city.gold < totalGold) { setErr('Не хватает золота'); return; }
    if (city.food < totalFood) { setErr('Не хватает еды'); return; }
    if ((city.steel || 0) < totalSteel) { setErr('Не хватает стали'); return; }
    if (city.population < totalPop) { setErr('Не хватает населения'); return; }
    setBusy(true);
    try { await onTrain(safeCount, 0); setCount(1); }
    catch (e: any) { setErr(e?.message || 'Ошибка'); }
    setBusy(false);
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(760px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        {err && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{err}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 4 }}>
          {archerBarracksCount > 1 && (
            <button onClick={onPrev} title="Предыдущая казарма стрелков" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="archer_barracks" size={130} />
          {archerBarracksCount > 1 && (
            <button onClick={onNext} title="Следующая казарма стрелков" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ width: 120, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <img src={unitArcherImg} alt="Стрелок" draggable={false} style={{ width: 64, height: 64, objectFit: 'contain' }} />
            <div style={{ fontSize: 13, color: '#ffe07a', fontWeight: 700 }}>{UNIT_NAMES.archer.name}</div>
          </div>

          <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#c8b898', minWidth: 84 }}>Количество</span>
              <input
                type="number"
                min={1}
                max={Math.max(1, free)}
                value={safeCount}
                onChange={(e) => setCount(Math.max(1, Math.min(free || 1, Number(e.target.value) || 1)))}
                disabled={free <= 0}
                style={{ width: 70, padding: '6px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 13 }}
              />
              <button
                onClick={order}
                disabled={busy || free <= 0}
                style={{
                  padding: '6px 16px',
                  background: (busy || free <= 0) ? '#3a2a18' : 'linear-gradient(180deg, #f5d76e, #b8860b)',
                  color: (busy || free <= 0) ? '#8a7a5a' : '#1a1410',
                  border: '2px solid #c9a227',
                  borderRadius: 8,
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: (busy || free <= 0) ? 'not-allowed' : 'pointer',
                  opacity: (busy || free <= 0) ? 0.6 : 1,
                }}
              >
                {busy ? '...' : 'Заказать'}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>за</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconGold} alt="Золото" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalGold}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconFood} alt="Еда" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalFood}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconSteel} alt="Сталь" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalSteel}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconPopulation} alt="Население" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalPop}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Время</span>
              <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalTime)}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Жалование</span>
              <span style={{ color: '#ffe07a', fontWeight: 700 }}>0.9/час</span>
            </div>

            {free <= 0 && (
              <div style={{ color: '#ff5a4a', fontSize: 13, fontWeight: 700 }}>
                Нельзя тренировать более {limit} Стрелков
              </div>
            )}
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, flexWrap: 'wrap' }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Тренируются</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(nextMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>следующий</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalRemainMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>все</span>
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{inQueue}</span>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function SkyAcademyEnterModal({
  info, lvl, city, training, now, buildingId,
  cellNumber, skyAcademyCount, onPrev, onNext,
  onClose, onTrain,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  training: TrainingRow[];
  now: number;
  buildingId: number;
  cellNumber: number | null;
  skyAcademyCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onTrain: (count: number, builders: number) => Promise<void>;
}) {
  const rule = { gold: 32, food: 32, steel: 8, population: 32, baseTime: 7200, levelTimes: [7200, 6300, 5400, 4500, 3600, 2700, 2100] };
  const queueLimits = [5, 10, 15, 20, 30, 50, 75];
  const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const limit = queueLimits[Math.max(0, Math.min(6, lvl - 1))];
  const myQueue = training.filter(q => q.unit_type === 'sky' && (q.building_id ?? 0) === buildingId);
  const inQueue = myQueue.reduce((s, q) => s + q.count, 0);
  const queueEnd = myQueue.length > 0 ? Math.max(...myQueue.map(q => new Date(q.ends_at).getTime())) : 0;
  const totalRemainMs = Math.max(0, queueEnd - now);
  const stepMs = (rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime) * 1000;
  const nextMs = Math.min(totalRemainMs, stepMs);
  const free = Math.max(0, limit - inQueue);

  const safeCount = Math.max(1, Math.min(count, Math.max(1, free)));
  useEffect(() => {
    setCount(Math.max(1, free));
  }, [free]);

  const baseTime = rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime;
  const totalGold = rule.gold * safeCount;
  const totalFood = rule.food * safeCount;
  const totalSteel = rule.steel * safeCount;
  const totalPop = rule.population * safeCount;
  const totalTime = baseTime;

  const fmt = (sec: number) => {
    const s = Math.max(0, Math.round(sec));
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

  const order = async () => {
    if (busy) return;
    setErr('');
    if (free <= 0) { setErr(`Нельзя тренировать более ${limit} Летающих`); return; }
    if (city.gold < totalGold) { setErr('Не хватает золота'); return; }
    if (city.food < totalFood) { setErr('Не хватает еды'); return; }
    if ((city.steel || 0) < totalSteel) { setErr('Не хватает стали'); return; }
    if (city.population < totalPop) { setErr('Не хватает населения'); return; }
    setBusy(true);
    try { await onTrain(safeCount, 0); setCount(1); }
    catch (e: any) { setErr(e?.message || 'Ошибка'); }
    setBusy(false);
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(760px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        {err && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{err}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 4 }}>
          {skyAcademyCount > 1 && (
            <button onClick={onPrev} title="Предыдущая академия небес" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="sky_academy" size={130} />
          {skyAcademyCount > 1 && (
            <button onClick={onNext} title="Следующая академия небес" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ width: 120, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <img src={unitSkyImg} alt="Летающий" draggable={false} style={{ width: 64, height: 64, objectFit: 'contain' }} />
            <div style={{ fontSize: 13, color: '#ffe07a', fontWeight: 700 }}>{UNIT_NAMES.sky.name}</div>
          </div>

          <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#c8b898', minWidth: 84 }}>Количество</span>
              <input
                type="number"
                min={1}
                max={Math.max(1, free)}
                value={safeCount}
                onChange={(e) => setCount(Math.max(1, Math.min(free || 1, Number(e.target.value) || 1)))}
                disabled={free <= 0}
                style={{ width: 70, padding: '6px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 13 }}
              />
              <button
                onClick={order}
                disabled={busy || free <= 0}
                style={{
                  padding: '6px 16px',
                  background: (busy || free <= 0) ? '#3a2a18' : 'linear-gradient(180deg, #f5d76e, #b8860b)',
                  color: (busy || free <= 0) ? '#8a7a5a' : '#1a1410',
                  border: '2px solid #c9a227',
                  borderRadius: 8,
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: (busy || free <= 0) ? 'not-allowed' : 'pointer',
                  opacity: (busy || free <= 0) ? 0.6 : 1,
                }}
              >
                {busy ? '...' : 'Заказать'}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>за</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconGold} alt="Золото" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalGold}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconFood} alt="Еда" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalFood}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconSteel} alt="Сталь" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalSteel}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconPopulation} alt="Население" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalPop}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Время</span>
              <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalTime)}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Жалование</span>
              <span style={{ color: '#ffe07a', fontWeight: 700 }}>0.7/час</span>
            </div>

            {free <= 0 && (
              <div style={{ color: '#ff5a4a', fontSize: 13, fontWeight: 700 }}>
                Нельзя тренировать более {limit} Летающих
              </div>
            )}
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, flexWrap: 'wrap' }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Тренируются</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(nextMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>следующий</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalRemainMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>все</span>
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{inQueue}</span>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function DiplomacyEnterModal({
  info, lvl, cellNumber, onClose,
}: {
  info: BuildingInfo;
  lvl: number;
  cellNumber: number | null;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'allies' | 'deputy' | 'clan' | 'ransom' | 'mentor'>('allies');

  const tabBtn = (key: string, label: string, disabled = false) => {
    const active = tab === key;
    return (
      <button
        key={key}
        disabled={disabled}
        onClick={() => { if (!disabled) setTab(key as any); }}
        style={{
          padding: '6px 14px',
          background: active ? 'linear-gradient(180deg, #e8d08a, #b8963b)' : (disabled ? '#1a1510' : '#2a1d10'),
          color: active ? '#1a1410' : (disabled ? '#6a5a3a' : '#e8d0a0'),
          border: active ? '1px solid #ffe07a' : '1px solid #4a3a26',
          borderRadius: '8px 8px 0 0',
          fontFamily: 'Georgia, serif',
          fontSize: 13,
          fontWeight: 700,
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.6 : 1,
        }}
      >
        {label}
      </button>
    );
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(760px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <BuildingVisual type="diplomacy" size={90} />
        </div>
        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878', marginTop: -6 }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid #5c4522', paddingBottom: 0, flexWrap: 'wrap' }}>
          {tabBtn('allies', 'Союзники')}
          {tabBtn('deputy', 'Заместитель', true)}
          {tabBtn('clan', 'Клан')}
          {tabBtn('ransom', 'Выкуп героя', true)}
          {tabBtn('mentor', 'Наставник')}
        </div>

        <div style={{ minHeight: 260, background: 'rgba(14,20,16,0.55)', border: '1px solid #4a3a26', borderRadius: 10, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {tab === 'allies' && (
            <>
              <div style={{ flex: 1, minHeight: 190, background: 'rgba(255,255,255,0.04)', border: '1px solid #3a2e1e', borderRadius: 8 }} />
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
                <button onClick={() => alert('Скоро.')} style={{ padding: '8px 24px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>Предложить союз</button>
              </div>
            </>
          )}

          {tab === 'clan' && (
            <>
              <div style={{ flex: 1, minHeight: 190, background: 'rgba(255,255,255,0.04)', border: '1px solid #3a2e1e', borderRadius: 8 }} />
              <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 4 }}>
                <button onClick={() => alert('Скоро.')} style={{ padding: '8px 22px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>Вступить в клан</button>
                <button onClick={() => alert('Скоро.')} style={{ padding: '8px 22px', background: 'linear-gradient(180deg, #8fd18f, #4a7fb8)', color: '#0a1a10', border: '2px solid #7ec8e3', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>Создать клан</button>
              </div>
            </>
          )}

          {tab === 'mentor' && (
            <>
              <div style={{ textAlign: 'center', fontSize: 14, color: '#ffe07a', fontWeight: 700 }}>Наставничество [1 ур]</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 13, color: '#d8c8a8', padding: '0 4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span>Учеников 0/5</span>
                  <button title="Письмо" onClick={() => alert('Скоро.')} style={{ width: 26, height: 20, background: 'linear-gradient(180deg, #f5d76e, #b8860b)', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
                    <svg width="14" height="10" viewBox="0 0 24 16" fill="none" stroke="#1a1410" strokeWidth="2"><rect x="1" y="1" width="22" height="14" rx="2" /><path d="M2 2l10 7 10-7" /></svg>
                  </button>
                </div>
                <span>Выпущено 0</span>
              </div>
              <div style={{ flex: 1, minHeight: 160, background: 'rgba(255,255,255,0.04)', border: '1px solid #3a2e1e', borderRadius: 8 }} />
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
                <button onClick={() => alert('Скоро.')} style={{ padding: '8px 24px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>Пригласить в ученики</button>
              </div>
            </>
          )}
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function ServantsAcademyEnterModal({
  info, lvl, city, training, now, buildingId,
  cellNumber, servantsAcademyCount, onPrev, onNext,
  onClose, onTrain,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  training: TrainingRow[];
  now: number;
  buildingId: number;
  cellNumber: number | null;
  servantsAcademyCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onTrain: (count: number, builders: number) => Promise<void>;
}) {
  const rule = { gold: 10, wood: 8, food: 1, population: 4, baseTime: 1200, levelTimes: [1200, 1080, 960, 840, 720, 600, 480] };
  const queueLimits = [30, 45, 70, 100, 150, 220, 300];
  const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const limit = queueLimits[Math.max(0, Math.min(6, lvl - 1))];
  const myQueue = training.filter(q => q.unit_type === 'servants' && (q.building_id ?? 0) === buildingId);
  const inQueue = myQueue.reduce((s, q) => s + q.count, 0);
  const queueEnd = myQueue.length > 0 ? Math.max(...myQueue.map(q => new Date(q.ends_at).getTime())) : 0;
  const totalRemainMs = Math.max(0, queueEnd - now);
  const stepMs = (rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime) * 1000;
  const nextMs = Math.min(totalRemainMs, stepMs);
  const free = Math.max(0, limit - inQueue);

  const safeCount = Math.max(1, Math.min(count, Math.max(1, free)));
  useEffect(() => {
    setCount(Math.max(1, free));
  }, [free]);

  const baseTime = rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime;
  const totalGold = rule.gold * safeCount;
  const totalWood = rule.wood * safeCount;
  const totalFood = rule.food * safeCount;
  const totalPop = rule.population * safeCount;
  const totalTime = baseTime;

  const fmt = (sec: number) => {
    const s = Math.max(0, Math.round(sec));
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

  const order = async () => {
    if (busy) return;
    setErr('');
    if (free <= 0) { setErr(`Нельзя тренировать более ${limit} Служителей`); return; }
    if (city.gold < totalGold) { setErr('Не хватает золота'); return; }
    if (city.wood < totalWood) { setErr('Не хватает дерева'); return; }
    if (city.food < totalFood) { setErr('Не хватает еды'); return; }
    if (city.population < totalPop) { setErr('Не хватает населения'); return; }
    setBusy(true);
    try { await onTrain(safeCount, 0); setCount(1); }
    catch (e: any) { setErr(e?.message || 'Ошибка'); }
    setBusy(false);
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(760px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        {err && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{err}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 4 }}>
          {servantsAcademyCount > 1 && (
            <button onClick={onPrev} title="Предыдущее училище служителей" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="servants" size={130} />
          {servantsAcademyCount > 1 && (
            <button onClick={onNext} title="Следующее училище служителей" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ width: 120, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <img src={unitServantsImg} alt="Служитель" draggable={false} style={{ width: 64, height: 64, objectFit: 'contain' }} />
            <div style={{ fontSize: 13, color: '#ffe07a', fontWeight: 700 }}>{UNIT_NAMES.servants.name}</div>
          </div>

          <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#c8b898', minWidth: 84 }}>Количество</span>
              <input
                type="number"
                min={1}
                max={Math.max(1, free)}
                value={safeCount}
                onChange={(e) => setCount(Math.max(1, Math.min(free || 1, Number(e.target.value) || 1)))}
                disabled={free <= 0}
                style={{ width: 70, padding: '6px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 13 }}
              />
              <button
                onClick={order}
                disabled={busy || free <= 0}
                style={{
                  padding: '6px 16px',
                  background: (busy || free <= 0) ? '#3a2a18' : 'linear-gradient(180deg, #f5d76e, #b8860b)',
                  color: (busy || free <= 0) ? '#8a7a5a' : '#1a1410',
                  border: '2px solid #c9a227',
                  borderRadius: 8,
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: (busy || free <= 0) ? 'not-allowed' : 'pointer',
                  opacity: (busy || free <= 0) ? 0.6 : 1,
                }}
              >
                {busy ? '...' : 'Заказать'}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>за</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconGold} alt="Золото" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalGold}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconWood} alt="Дерево" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalWood}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconFood} alt="Еда" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalFood}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconPopulation} alt="Население" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalPop}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Время</span>
              <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalTime)}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Жалование</span>
              <span style={{ color: '#ffe07a', fontWeight: 700 }}>0.1/час</span>
            </div>

            {free <= 0 && (
              <div style={{ color: '#ff5a4a', fontSize: 13, fontWeight: 700 }}>
                Нельзя тренировать более {limit} Служителей
              </div>
            )}
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, flexWrap: 'wrap' }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Тренируются</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(nextMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>следующий</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalRemainMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>все</span>
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{inQueue}</span>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}


function SwordAcademyEnterModal({
  info, lvl, city, training, now, buildingId,
  cellNumber, swordAcademyCount, onPrev, onNext,
  onClose, onTrain,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  training: TrainingRow[];
  now: number;
  buildingId: number;
  cellNumber: number | null;
  swordAcademyCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onTrain: (count: number, builders: number) => Promise<void>;
}) {
  const rule = { gold: 15, wood: 15, food: 20, population: 25, baseTime: 1800, levelTimes: [1800, 1620, 1440, 1260, 1080, 900, 720] };
  const queueLimits = [20, 30, 45, 60, 80, 100, 150];
  const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const limit = queueLimits[Math.max(0, Math.min(6, lvl - 1))];
  const myQueue = training.filter(q => q.unit_type === 'warrior' && (q.building_id ?? 0) === buildingId);
  const inQueue = myQueue.reduce((s, q) => s + q.count, 0);
  const queueEnd = myQueue.length > 0 ? Math.max(...myQueue.map(q => new Date(q.ends_at).getTime())) : 0;
  const totalRemainMs = Math.max(0, queueEnd - now);
  const stepMs = (rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime) * 1000;
  const nextMs = Math.min(totalRemainMs, stepMs);
  const free = Math.max(0, limit - inQueue);

  const safeCount = Math.max(1, Math.min(count, Math.max(1, free)));
  useEffect(() => {
    setCount(Math.max(1, free));
  }, [free]);

  const baseTime = rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime;
  const totalGold = rule.gold * safeCount;
  const totalWood = rule.wood * safeCount;
  const totalFood = rule.food * safeCount;
  const totalPop = rule.population * safeCount;
  const totalTime = baseTime;

  const fmt = (sec: number) => {
    const s = Math.max(0, Math.round(sec));
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

  const order = async () => {
    if (busy) return;
    setErr('');
    if (free <= 0) { setErr(`Нельзя тренировать более ${limit} Воинов`); return; }
    if (city.gold < totalGold) { setErr('Не хватает золота'); return; }
    if (city.wood < totalWood) { setErr('Не хватает дерева'); return; }
    if (city.food < totalFood) { setErr('Не хватает еды'); return; }
    if (city.population < totalPop) { setErr('Не хватает населения'); return; }
    setBusy(true);
    try { await onTrain(safeCount, 0); setCount(1); }
    catch (e: any) { setErr(e?.message || 'Ошибка'); }
    setBusy(false);
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(760px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        {err && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{err}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 4 }}>
          {swordAcademyCount > 1 && (
            <button onClick={onPrev} title="Предыдущая академия меча" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="sword_academy" size={130} />
          {swordAcademyCount > 1 && (
            <button onClick={onNext} title="Следующая академия меча" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ width: 120, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <img src={unitWarriorImg} alt="Воин" draggable={false} style={{ width: 64, height: 64, objectFit: 'contain' }} />
            <div style={{ fontSize: 13, color: '#ffe07a', fontWeight: 700 }}>{UNIT_NAMES.warrior.name}</div>
          </div>

          <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#c8b898', minWidth: 84 }}>Количество</span>
              <input
                type="number"
                min={1}
                max={Math.max(1, free)}
                value={safeCount}
                onChange={(e) => setCount(Math.max(1, Math.min(free || 1, Number(e.target.value) || 1)))}
                disabled={free <= 0}
                style={{ width: 70, padding: '6px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 13 }}
              />
              <button
                onClick={order}
                disabled={busy || free <= 0}
                style={{
                  padding: '6px 16px',
                  background: (busy || free <= 0) ? '#3a2a18' : 'linear-gradient(180deg, #f5d76e, #b8860b)',
                  color: (busy || free <= 0) ? '#8a7a5a' : '#1a1410',
                  border: '2px solid #c9a227',
                  borderRadius: 8,
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: (busy || free <= 0) ? 'not-allowed' : 'pointer',
                  opacity: (busy || free <= 0) ? 0.6 : 1,
                }}
              >
                {busy ? '...' : 'Заказать'}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>за</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconGold} alt="Золото" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalGold}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconWood} alt="Дерево" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalWood}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconFood} alt="Еда" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalFood}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconPopulation} alt="Население" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalPop}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Время</span>
              <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalTime)}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Жалование</span>
              <span style={{ color: '#ffe07a', fontWeight: 700 }}>0.4/час</span>
            </div>

            {free <= 0 && (
              <div style={{ color: '#ff5a4a', fontSize: 13, fontWeight: 700 }}>
                Нельзя тренировать более {limit} Воинов
              </div>
            )}
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, flexWrap: 'wrap' }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Тренируются</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(nextMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>следующий</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalRemainMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>все</span>
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{inQueue}</span>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function MarketEnterModal({
  info, lvl, city, cellNumber, onClose,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  cellNumber: number | null;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'buy' | 'sell' | 'exchange' | 'auction'>('buy');
  const [sellResource, setSellResource] = useState('wood');
  const caps = [3000, 6000, 12000, 24000, 48000, 72000, 144000];
  const cap = caps[Math.max(0, Math.min(6, lvl - 1))];
  const soon = () => alert('Скоро.');
  const tabBtn = (key: 'buy' | 'sell' | 'exchange' | 'auction', label: string) => (
    <button key={key} onClick={() => setTab(key)} style={{ padding: '6px 14px', background: tab === key ? 'linear-gradient(180deg, #e8d08a, #b8963b)' : '#2a1d10', color: tab === key ? '#1a1410' : '#e8d0a0', border: tab === key ? '1px solid #ffe07a' : '1px solid #4a3a26', borderRadius: '8px 8px 0 0', fontFamily: 'Georgia, serif', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>{label}</button>
  );
  const exchangeRates = [
    { key: 'gold', icon: iconGold, rate: '1/1' },
    { key: 'wood', icon: iconWood, rate: '15/1' },
    { key: 'stone', icon: iconStone, rate: '33/1' },
    { key: 'food', icon: iconFood, rate: '70/1' },
    { key: 'steel', icon: iconSteel, rate: '105/1' },
  ];
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(900px, 96vw)', maxHeight: '94vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textAlign: 'center' }}>{info.name} · ур. {lvl}</h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer' }}>✕</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}><BuildingVisual type="market" size={90} /></div>
        {cellNumber !== null && <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878', marginTop: -6 }}>Ячейка {cellNumber}</div>}
        <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid #5c4522', flexWrap: 'wrap' }}>
          {tabBtn('buy', 'Купить')}{tabBtn('sell', 'Продать')}{tabBtn('exchange', 'Обменять')}{tabBtn('auction', 'Аукцион')}
        </div>
        {tab === 'buy' && <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <select defaultValue="all" style={{ padding: '4px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 12, alignSelf: 'flex-start' }}><option value="all">все</option></select>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid #3a2e1e' }}><thead><tr style={{ color: '#e8c547' }}><th /><th>Кол-во</th><th>Цена</th><th>Сумма</th><th>Время доставки</th></tr></thead><tbody><tr><td colSpan={5} style={{ height: 130 }} /></tr></tbody></table>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, fontSize: 12, color: '#e8c547' }}><span onClick={soon}>&lt;&lt;</span><span onClick={soon}>&lt;</span><span>1</span><span onClick={soon}>&gt;</span><span onClick={soon}>&gt;&gt;</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', fontSize: 12 }}><span>Количество</span><input type="number" defaultValue={0} disabled style={{ width: 60 }} /><button disabled>Купить</button><span>за</span><img src={iconGold} alt="" style={{ width: 14, height: 14 }} /><span>0</span><span>Продавец</span></div>
        </div>}
        {tab === 'sell' && <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <div style={{ width: 210, background: 'rgba(255,255,255,0.04)', border: '1px solid #3a2e1e', borderRadius: 8, padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12 }}>
            <label>Ресурс <select value={sellResource} onChange={(e) => setSellResource(e.target.value)}><option value="wood">Дерево</option><option value="stone">Камень</option><option value="food">Еда</option><option value="steel">Сталь</option></select></label>
            <label>Кол-во <input type="number" defaultValue={1} min={1} /></label><label>Цена <img src={iconGold} alt="" style={{ width: 14, height: 14 }} /><input type="number" defaultValue={1} min={1} max={5} /></label>
            <div>Сумма <img src={iconGold} alt="" style={{ width: 14, height: 14 }} /> 1</div><div>Налог 10%</div><div style={{ fontSize: 11, color: '#a89878' }}>Цена от 1 до 5</div><button onClick={soon}>Продать</button>
          </div>
          <div style={{ flex: 1, minWidth: 280 }}><table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid #3a2e1e' }}><thead><tr><th>Ресурс</th><th>Кол-во</th><th>Цена</th><th>Сумма</th></tr></thead><tbody><tr><td colSpan={4} style={{ height: 130 }} /></tr></tbody></table><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#a89878' }}><span>Лотов: 0 из 10</span><span>Ресурсов: 0 из {cap}</span></div></div>
        </div>}
        {tab === 'exchange' && <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <div style={{ width: 210, background: 'rgba(255,255,255,0.04)', border: '1px solid #3a2e1e', borderRadius: 8, padding: 10, fontSize: 12 }}><div>Ваши ресурсы</div>{[{ label: 'Золото', icon: iconGold, val: city.gold }, { label: 'Дерево', icon: iconWood, val: city.wood }, { label: 'Камень', icon: iconStone, val: city.stone }, { label: 'Еда', icon: iconFood, val: city.food }, { label: 'Сталь', icon: iconSteel, val: city.steel || 0 }].map(r => <div key={r.label} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '3px 0' }}><img src={r.icon} alt="" style={{ width: 16, height: 16 }} /><span>{Math.floor(r.val)}</span></div>)}</div>
          <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 12 }}><div>Количество</div><input type="range" min={0} max={100} defaultValue={0} disabled style={{ width: '70%' }} /><div style={{ display: 'flex', gap: 14 }}><span><img src={iconGold} alt="" style={{ width: 14, height: 14 }} /> 0</span><span><img src={iconWood} alt="" style={{ width: 14, height: 14 }} /> 0</span></div><button disabled>Обменять</button></div>
          <div style={{ width: 150, background: 'rgba(255,255,255,0.04)', border: '1px solid #3a2e1e', borderRadius: 8, padding: 10, fontSize: 12 }}><div>Курс:</div>{exchangeRates.map(r => <div key={r.key} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '3px 0' }}><img src={r.icon} alt="" style={{ width: 16, height: 16 }} /><span>{r.rate}</span></div>)}</div>
        </div>}
        {tab === 'auction' && <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}><table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid #3a2e1e' }}><thead><tr><th>Лот</th><th>Цена</th><th>Сумма</th><th>Аукционер</th><th>Завершение</th></tr></thead><tbody><tr><td colSpan={5} style={{ height: 120 }} /></tr></tbody></table><div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', fontSize: 12 }}><span>Текущая ставка: 0</span><span>Лот: —</span><span>Осталось: —</span><span>Максимальная ставка: 0</span></div><div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 12 }}><span>Ваша ставка:</span><img src={iconGold} alt="" style={{ width: 14, height: 14 }} /><input type="number" defaultValue={0} disabled style={{ width: 90 }} /><button disabled>Предложить</button></div></div>}
        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}><span style={{ color: '#7a6a4a' }}>Строители</span><span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span></div><input type="range" min={1} max={1} value={1} disabled style={{ width: '100%' }} /></div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}><button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer' }}>ОК</button></div>
      </div>
    </div>
  );
}

function CavalryBarracksEnterModal({
  info, lvl, city, training, now, buildingId,
  cellNumber, cavalryBarracksCount, onPrev, onNext,
  onClose, onTrain,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  training: TrainingRow[];
  now: number;
  buildingId: number;
  cellNumber: number | null;
  cavalryBarracksCount: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onTrain: (count: number, builders: number) => Promise<void>;
}) {
  const rule = { gold: 28, food: 36, steel: 2, population: 28, baseTime: 3600, levelTimes: [3600, 3240, 2880, 2520, 2160, 1800, 1440] };
  const queueLimits = [10, 20, 35, 50, 70, 90, 110];
  const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const limit = queueLimits[Math.max(0, Math.min(6, lvl - 1))];
  const myQueue = training.filter(q => q.unit_type === 'cavalry' && (q.building_id ?? 0) === buildingId);
  const inQueue = myQueue.reduce((s, q) => s + q.count, 0);
  const queueEnd = myQueue.length > 0 ? Math.max(...myQueue.map(q => new Date(q.ends_at).getTime())) : 0;
  const totalRemainMs = Math.max(0, queueEnd - now);
  const stepMs = (rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime) * 1000;
  const nextMs = Math.min(totalRemainMs, stepMs);
  const free = Math.max(0, limit - inQueue);

  const safeCount = Math.max(1, Math.min(count, Math.max(1, free)));
  useEffect(() => {
    setCount(Math.max(1, free));
  }, [free]);

  const baseTime = rule.levelTimes[Math.max(0, Math.min(6, lvl - 1))] || rule.baseTime;
  const totalGold = rule.gold * safeCount;
  const totalFood = rule.food * safeCount;
  const totalSteel = rule.steel * safeCount;
  const totalPop = rule.population * safeCount;
  const totalTime = baseTime;

  const fmt = (sec: number) => {
    const s = Math.max(0, Math.round(sec));
    return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

  const order = async () => {
    if (busy) return;
    setErr('');
    if (free <= 0) { setErr(`Нельзя тренировать более ${limit} Всадников`); return; }
    if (city.gold < totalGold) { setErr('Не хватает золота'); return; }
    if (city.food < totalFood) { setErr('Не хватает еды'); return; }
    if ((city.steel || 0) < totalSteel) { setErr('Не хватает стали'); return; }
    if (city.population < totalPop) { setErr('Не хватает населения'); return; }
    setBusy(true);
    try { await onTrain(safeCount, 0); setCount(1); }
    catch (e: any) { setErr(e?.message || 'Ошибка'); }
    setBusy(false);
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(760px, 94vw)', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 19, margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)', textAlign: 'center' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        {err && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{err}</div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 4 }}>
          {cavalryBarracksCount > 1 && (
            <button onClick={onPrev} title="Предыдущая конюшня" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="16,4 6,12 16,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
          <BuildingVisual type="cavalry_barracks" size={130} />
          {cavalryBarracksCount > 1 && (
            <button onClick={onNext} title="Следующая конюшня" style={{ width: 40, height: 40, background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <polygon points="8,4 18,12 8,20" fill="#7dff8a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>

        {cellNumber !== null && (
          <div style={{ textAlign: 'center', fontSize: 12, color: '#a89878' }}>Ячейка {cellNumber}</div>
        )}

        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ width: 120, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <img src={unitCavalryImg} alt="Всадник" draggable={false} style={{ width: 64, height: 64, objectFit: 'contain' }} />
            <div style={{ fontSize: 13, color: '#ffe07a', fontWeight: 700 }}>{UNIT_NAMES.cavalry.name}</div>
          </div>

          <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: '#c8b898', minWidth: 84 }}>Количество</span>
              <input
                type="number"
                min={1}
                max={Math.max(1, free)}
                value={safeCount}
                onChange={(e) => setCount(Math.max(1, Math.min(free || 1, Number(e.target.value) || 1)))}
                disabled={free <= 0}
                style={{ width: 70, padding: '6px 8px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 13 }}
              />
              <button
                onClick={order}
                disabled={busy || free <= 0}
                style={{
                  padding: '6px 16px',
                  background: (busy || free <= 0) ? '#3a2a18' : 'linear-gradient(180deg, #f5d76e, #b8860b)',
                  color: (busy || free <= 0) ? '#8a7a5a' : '#1a1410',
                  border: '2px solid #c9a227',
                  borderRadius: 8,
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: (busy || free <= 0) ? 'not-allowed' : 'pointer',
                  opacity: (busy || free <= 0) ? 0.6 : 1,
                }}
              >
                {busy ? '...' : 'Заказать'}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>за</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconGold} alt="Золото" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalGold}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconFood} alt="Еда" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalFood}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconSteel} alt="Сталь" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalSteel}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a', fontWeight: 700 }}>
                <img src={iconPopulation} alt="Население" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                {totalPop}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Время</span>
              <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalTime)}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
              <span style={{ color: '#c8b898' }}>Жалование</span>
              <span style={{ color: '#ffe07a', fontWeight: 700 }}>0.6/час</span>
            </div>

            {free <= 0 && (
              <div style={{ color: '#ff5a4a', fontSize: 13, fontWeight: 700 }}>
                Нельзя тренировать более {limit} Всадников
              </div>
            )}
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, flexWrap: 'wrap' }}>
            <span style={{ color: '#e8c547', fontWeight: 700 }}>Тренируются</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(nextMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>следующий</span>
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmt(totalRemainMs / 1000)}</span>
            <span style={{ color: '#c8b898' }}>все</span>
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{inQueue}</span>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>
            ОК
          </button>
        </div>
      </div>
    </div>
  );
}

function UpgradeModal({
  type, level, city, army, loading, error, onClose, onConfirm,
}: {
  type: BuildingKey;
  level: number;
  city: City;
  army?: Army[];
  loading: boolean;
  error: string;
  onClose: () => void;
  onConfirm: (buildersUsed: number) => void;
}) {
  const info = BUILDING_NAMES[type];
  const newLevel = level + 1;
    const [builders, setBuilders] = useState(() => {
    if (type === 'market') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [200, 400, 700, 1000, 1500, 2000][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
    if (type === 'reflection_chamber') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [400, 600, 800, 1000, 1200, 1500][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
    if (type === 'vision_sanctuary') {
      const vals = [400, 600, 800, 1000, 1200, 1500];
      return Math.max(1, Math.min(city.population, vals[Math.max(0, Math.min(5, level - 1))]));
    }
    if (type === 'vault') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [3000, 4000, 5000, 6000, 7500, 9000][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
    if (type === 'townhall') {
      const nl = level + 1;
      if (nl > 5) return 1;
      const n = [50, 70, 100, 150][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
    if (type === 'scout_house') {
      const vals = [250, 300, 350, 400, 500, 600];
      return vals[Math.max(0, Math.min(5, level - 1))];
    }
    if (type === 'watch_yard') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [500, 1000, 1500, 2000, 3000, 4000][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
    if (type === 'discovery_academy') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [400, 800, 1200, 1500, 2000, 3000][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }

    if (type === 'dungeon') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [2500, 3000, 4000, 5000, 6000, 8000][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
    if (type === 'monastery') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [2400, 2600, 2800, 3000, 3200, 3400][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
    if (type === 'archer_barracks') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [1600, 1800, 2000, 2200, 2500, 2800][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
    if (type === 'sky_academy') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [1300, 1400, 1600, 1800, 2000, 2200][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
    if (type === 'servants') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [300, 400, 600, 800, 1000, 1200][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
    if (type === 'sword_academy') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [300, 400, 600, 800, 1000, 1200][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
    if (type === 'cavalry_barracks') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [900, 1000, 1200, 1500, 1800, 2200][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
    if (type === 'merchant_school') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = 200 + 20 * (nl - 1);
      return Math.max(1, Math.min(city.population, n));
    }
    if (type === 'house') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [100, 150, 200, 250, 300, 350][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
        if (type === 'warehouse') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [100, 150, 200, 300, 400, 500][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
        if (type === 'temple') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [200, 250, 300, 350, 400, 500][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
        if (type === 'sawmill') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [100, 150, 200, 250, 300, 400][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
        if (type === 'quarry') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [100, 150, 200, 250, 300, 400][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
        if (type === 'goldmine') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [100, 150, 200, 250, 300, 400][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
        if (type === 'farm') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [100, 150, 200, 250, 300, 400][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
        if (type === 'steelmine') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [100, 150, 200, 250, 300, 400][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
        if (type === 'fortification') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [500, 1000, 1500, 2000, 2500, 3000][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
        if (type === 'tower') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [1000, 1500, 2000, 2500, 3000, 4000][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
        if (type === 'magic_bastion') {
      const nl = level + 1;
      if (nl > 7) return 1;
      const n = [1500, 2000, 2500, 3000, 3500, 4500][nl - 2];
      return Math.max(1, Math.min(city.population, n));
    }
  const n = BUILDING_NAMES[type].builders || 1;
    return Math.max(1, Math.min(city.population, n));
  });

  let cost: Record<string, number> = {};
  let crystals = 0;
  let baseTime = 0;
  let need = 0;
  let maxLevel = 100;

  if (type === 'merchant_school') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Купеческое училище уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    cost = {
      gold: 1000 * (newLevel - 1) * 2,
      stone: [1000, 2000, 4000, 6000, 8000, 10000][idx],
    };
    const steel = [0, 100, 300, 500, 800, 1100][idx];
    if (steel > 0) cost.steel = steel;
    crystals = newLevel === 6 ? 20 : newLevel === 7 ? 40 : 0;
    baseTime = [6, 12, 18, 24, 30, 36][idx] * 3600;
    need = 200 + 20 * (newLevel - 1);
  } else if (type === 'market') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Рынок уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [1000, 3000, 6000, 10000, 15000, 20000];
    const woodCosts = [2000, 6000, 12000, 18000, 25000, 35000];
    const stoneCosts = [2000, 6000, 12000, 18000, 25000, 35000];
    const steelCosts = [100, 300, 600, 1200, 2000, 3000];
    const crystalCosts = [0, 0, 0, 0, 15, 30];
    const timeHours = [2, 4, 8, 16, 32, 64];
    const builderNums = [200, 400, 700, 1000, 1500, 2000];
    cost = { gold: goldCosts[idx], wood: woodCosts[idx], stone: stoneCosts[idx], steel: steelCosts[idx] };
    crystals = crystalCosts[idx];
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'reflection_chamber') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Палата отражений уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const stoneCosts = [1600, 3200, 5000, 8000, 12000, 18000];
    const steelCosts = [0, 300, 500, 1000, 2000, 3500];
    const crystalCosts = [0, 0, 0, 0, 30, 60];
    const timeHours = [12, 18, 24, 30, 36, 42];
    const builderNums = [400, 600, 800, 1000, 1200, 1500];
    cost = { stone: stoneCosts[idx] };
    if (steelCosts[idx] > 0) cost.steel = steelCosts[idx];
    crystals = crystalCosts[idx];
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'vision_sanctuary') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Святилище видений уже 7 уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const stoneCosts = [800, 1600, 3000, 5000, 8000, 12000];
    const steelCosts = [0, 200, 200, 400, 800, 1500];
    const crystalCosts = [0, 0, 0, 0, 30, 60];
    const timeHours = [12, 18, 24, 30, 36, 42];
    const builderNums = [400, 600, 800, 1000, 1200, 1500];
    cost = { stone: stoneCosts[idx] };
    if (steelCosts[idx] > 0) cost.steel = steelCosts[idx];
    crystals = crystalCosts[idx];
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'vault') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Хранилище ценностей уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [30000, 45000, 60000, 75000, 90000, 100000];
    const woodCosts = [40000, 90000, 160000, 250000, 360000, 500000];
    const stoneCosts = [40000, 90000, 160000, 250000, 360000, 500000];
    const steelCosts = [6000, 14000, 25000, 40000, 65000, 100000];
    const crystalCosts = [0, 0, 0, 0, 250, 500];
    const timeHours = [24, 48, 96, 144, 192, 240];
    const builderNums = [3000, 4000, 5000, 6000, 7500, 9000];
    cost = { gold: goldCosts[idx], wood: woodCosts[idx], stone: stoneCosts[idx], steel: steelCosts[idx] };
    crystals = crystalCosts[idx];
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'scout_house') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Дом разведчиков уже 7 уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const golds = [1000, 2000, 5000, 7000, 10000, 20000];
    const stones = [1500, 5000, 15000, 30000, 50000, 80000];
    const steels = [0, 500, 1000, 2000, 3000, 5000];
    const crystalCosts = [0, 0, 0, 0, 25, 50];
    const hours = [4, 8, 16, 24, 48, 72];
    const buildersList = [250, 300, 350, 400, 500, 600];
    cost = { gold: golds[idx], stone: stones[idx] };
    if (steels[idx]) cost.steel = steels[idx];
    crystals = crystalCosts[idx];
    baseTime = hours[idx] * 3600;
    need = buildersList[idx];
        } else if (type === 'house') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Жилище уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [500, 1000, 1500, 2250, 3000, 4500];
    const woodCosts = [1500, 3000, 6000, 15000, 40000, 60000];
    const stoneCosts = [650, 1300, 2600, 5000, 12500, 20000];
    const steelCosts = [0, 0, 0, 0, 2000, 3000];
    const crystalCosts = [0, 0, 0, 0, 10, 20];
    const timeHours = [1, 4, 8, 16, 32, 48];
    const builderNums = [100, 150, 200, 250, 300, 350];

    cost = { gold: goldCosts[idx], wood: woodCosts[idx], stone: stoneCosts[idx] };
    if (steelCosts[idx] > 0) cost.steel = steelCosts[idx];
    crystals = crystalCosts[idx];
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'alchemist') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Лаборатория уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const woodCosts = [500, 1000, 2500, 6000, 15000, 35000];
    const stoneCosts = [800, 1600, 4000, 10000, 25000, 60000];
    const crystalCosts = [0, 0, 0, 0, 40, 60];
    const timeHours = [1, 2, 5, 12, 28, 64];
    const builderNums = [200, 250, 300, 350, 400, 500];

    cost = { wood: woodCosts[idx], stone: stoneCosts[idx] };
    crystals = crystalCosts[idx];
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'temple') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Храм уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const woodCosts = [1000, 2000, 4000, 8000, 16000, 32000];
    const stoneCosts = [3000, 6000, 12000, 24000, 48000, 96000];
    const crystalCosts = [0, 0, 0, 0, 40, 60];
    const timeHours = [4, 8, 16, 24, 36, 48];
    const builderNums = [200, 250, 300, 350, 400, 500];

    cost = { wood: woodCosts[idx], stone: stoneCosts[idx] };
    crystals = crystalCosts[idx];
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'sawmill') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Лесопилка уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [700, 1400, 2800, 5600, 11200, 22400];
    const stoneCosts = [300, 600, 1200, 2400, 4800, 9600];
    const timeHours = [1, 2, 4, 8, 16, 32];
    const builderNums = [100, 150, 200, 250, 300, 400];
    cost = { gold: goldCosts[idx], stone: stoneCosts[idx] };
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'quarry') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Карьер уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const woodCosts = [700, 1400, 2800, 5600, 11200, 22400];
    const goldCosts = [300, 600, 1200, 2400, 4800, 9600];
    const timeHours = [1, 2, 4, 8, 16, 32];
    const builderNums = [100, 150, 200, 250, 300, 400];
    cost = { wood: woodCosts[idx], gold: goldCosts[idx] };
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'goldmine') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Золотая шахта уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const woodCosts = [700, 1400, 2800, 5600, 11200, 22400];
    const stoneCosts = [300, 600, 1200, 2400, 4800, 9600];
    const timeHours = [1, 2, 4, 8, 16, 32];
    const builderNums = [100, 150, 200, 250, 300, 400];
    cost = { wood: woodCosts[idx], stone: stoneCosts[idx] };
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
    } else if (type === 'farm') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Ферма уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const woodCosts = [4000, 8000, 16000, 32000, 64000, 128000];
    const stoneCosts = [1500, 3000, 6000, 12000, 24000, 48000];
    const timeHours = [3, 6, 12, 24, 48, 96];
    const builderNums = [100, 150, 200, 250, 300, 400];

    cost = { wood: woodCosts[idx], stone: stoneCosts[idx] };
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'steelmine') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Стальная шахта уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [200, 400, 800, 1600, 3200, 6400];
    const woodCosts = [2000, 4000, 8000, 16000, 32000, 64000];
    const stoneCosts = [2000, 4000, 8000, 16000, 32000, 64000];
    const timeHours = [3, 6, 12, 24, 48, 96];
    const builderNums = [100, 150, 200, 250, 300, 400];

    cost = { gold: goldCosts[idx], wood: woodCosts[idx], stone: stoneCosts[idx] };
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'fortification') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Укрепление уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [2000, 5000, 10000, 20000, 40000, 80000];
    const woodCosts = [10000, 20000, 40000, 80000, 160000, 320000];
    const stoneCosts = [4000, 9000, 18000, 36000, 72000, 144000];
    const steelCosts = [200, 500, 1000, 2000, 4000, 8000];
    const crystalCosts = [0, 0, 0, 0, 50, 80];
    const timeSecs = [43200, 86400, 172800, 345600, 691200, 1382400];
    const builderNums = [500, 1000, 1500, 2000, 2500, 3000];

    cost = { gold: goldCosts[idx], wood: woodCosts[idx], stone: stoneCosts[idx], steel: steelCosts[idx] };
    crystals = crystalCosts[idx];
    baseTime = timeSecs[idx];
    need = builderNums[idx];
  } else if (type === 'tower') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Башня уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [3000, 2000, 5000, 10000, 20000, 40000];
    const woodCosts = [16000, 32000, 64000, 128000, 256000, 512000];
    const stoneCosts = [9000, 22000, 48000, 96000, 192000, 384000];
    const steelCosts = [400, 1000, 2000, 4000, 8000, 16000];
    const crystalCosts = [0, 0, 0, 0, 50, 80];
    const timeSecs = [43200, 86400, 172800, 345600, 691200, 1382400];
    const builderNums = [1000, 1500, 2000, 2500, 3000, 4000];

    cost = { gold: goldCosts[idx], wood: woodCosts[idx], stone: stoneCosts[idx], steel: steelCosts[idx] };
    crystals = crystalCosts[idx];
    baseTime = timeSecs[idx];
    need = builderNums[idx];
  } else if (type === 'magic_bastion') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Магический бастион уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [5000, 12000, 22000, 35000, 50000, 80000];
    const woodCosts = [30000, 50000, 80000, 110000, 150000, 220000];
    const stoneCosts = [20000, 35000, 60000, 80000, 110000, 160000];
    const steelCosts = [2000, 5000, 10000, 15000, 25000, 40000];
    const crystalCosts = [0, 20, 50, 75, 100, 150];
    const timeSecs = [86400, 172800, 259200, 345600, 432000, 518400];
    const builderNums = [1500, 2000, 2500, 3000, 3500, 4500];
    cost = { gold: goldCosts[idx], wood: woodCosts[idx], stone: stoneCosts[idx], steel: steelCosts[idx] };
    crystals = crystalCosts[idx];
    baseTime = timeSecs[idx];
    need = builderNums[idx];
  } else if (type === 'watch_yard') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Двор дозорных уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [1500, 3000, 6000, 10000, 15000, 30000];
    const stoneCosts = [2000, 5000, 15000, 30000, 50000, 80000];
    const steelCosts = [0, 500, 1500, 3000, 6000, 10000];
    const crystalCosts = [0, 0, 0, 0, 25, 50];
    const timeHours = [4, 8, 16, 24, 48, 72];
    const builderNums = [500, 1000, 1500, 2000, 3000, 4000];

    cost = { gold: goldCosts[idx], stone: stoneCosts[idx] };
    if (steelCosts[idx] > 0) cost.steel = steelCosts[idx];
    crystals = crystalCosts[idx];
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
    } else if (type === 'discovery_academy') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Академия открытий уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [3000, 6000, 12000, 20000, 30000, 50000];
    const stoneCosts = [5000, 10000, 20000, 35000, 50000, 80000];
    const steelCosts = [0, 1000, 1500, 2000, 3000, 5000];
    const crystalCosts = [0, 0, 0, 25, 50, 80];
    const timeHours = [4, 8, 16, 24, 48, 72];
    const builderNums = [400, 800, 1200, 1500, 2000, 3000];

    cost = { gold: goldCosts[idx], stone: stoneCosts[idx] };
    if (steelCosts[idx] > 0) cost.steel = steelCosts[idx];
    crystals = crystalCosts[idx];
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'monastery') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Монастырь уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [10000, 25000, 50000, 100000, 150000, 200000];
    const stoneCosts = [30000, 75000, 150000, 250000, 350000, 500000];
    const steelCosts = [5000, 15000, 40000, 80000, 120000, 200000];
    const timeHours = [24, 48, 96, 144, 240, 360];
    const builderNums = [2400, 2600, 2800, 3000, 3200, 3400];

    cost = { gold: goldCosts[idx], stone: stoneCosts[idx], steel: steelCosts[idx] };
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'dungeon') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Казематы уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const woodCosts = [100000, 110000, 120000, 130000, 140000, 160000];
    const stoneCosts = [50000, 60000, 70000, 80000, 90000, 110000];
    const crystalCosts = [0, 0, 0, 0, 100, 150];
    const timeHours = [96, 120, 144, 168, 192, 240];
    const builderNums = [2500, 3000, 4000, 5000, 6000, 8000];

    cost = { wood: woodCosts[idx], stone: stoneCosts[idx] };
    crystals = crystalCosts[idx];
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'archer_barracks') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Казарма стрелков уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [20000, 50000, 100000, 150000, 220000, 300000];
    const woodCosts = [30000, 75000, 150000, 250000, 350000, 450000];
    const stoneCosts = [30000, 75000, 150000, 250000, 350000, 450000];
    const steelCosts = [10000, 25000, 50000, 90000, 130000, 180000];
    const timeHours = [24, 48, 96, 144, 240, 360];
    const builderNums = [1600, 1800, 2000, 2200, 2500, 2800];

    cost = { gold: goldCosts[idx], wood: woodCosts[idx], stone: stoneCosts[idx], steel: steelCosts[idx] };
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'sky_academy') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Академия небес уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [15000, 40000, 80000, 130000, 200000, 260000];
    const woodCosts = [25000, 60000, 120000, 200000, 300000, 400000];
    const stoneCosts = [25000, 60000, 120000, 200000, 300000, 400000];
    const steelCosts = [8000, 20000, 40000, 70000, 110000, 150000];
    const timeHours = [24, 48, 96, 144, 240, 300];
    const builderNums = [1300, 1400, 1600, 1800, 2000, 2200];

    cost = { gold: goldCosts[idx], wood: woodCosts[idx], stone: stoneCosts[idx], steel: steelCosts[idx] };
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'sword_academy') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Академия меча уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [2000, 5000, 10000, 16000, 24000, 36000];
    const woodCosts = [3000, 7000, 15000, 25000, 40000, 60000];
    const stoneCosts = [2000, 5000, 10000, 18000, 30000, 50000];
    const steelCosts = [500, 1000, 2000, 4000, 7000, 12000];
    const timeHours = [12, 24, 48, 96, 192, 384];
    const builderNums = [300, 400, 600, 800, 1000, 1200];
    cost = { gold: goldCosts[idx], wood: woodCosts[idx], stone: stoneCosts[idx], steel: steelCosts[idx] };
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'cavalry_barracks') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Конюшня уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [12000, 30000, 60000, 90000, 110000, 110000];
    const woodCosts = [20000, 50000, 100000, 150000, 220000, 300000];
    const stoneCosts = [15000, 35000, 70000, 120000, 160000, 200000];
    const steelCosts = [6000, 15000, 30000, 60000, 120000, 180000];
    const timeHours = [24, 48, 96, 144, 192, 240];
    const builderNums = [900, 1000, 1200, 1500, 1800, 2200];

    cost = { gold: goldCosts[idx], wood: woodCosts[idx], stone: stoneCosts[idx], steel: steelCosts[idx] };
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'warehouse') {

    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Склад уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [2000, 4000, 8000, 16000, 32000, 64000];
    const woodCosts = [3000, 6000, 10000, 16000, 26000, 40000];
    const stoneCosts = [3000, 6000, 10000, 16000, 26000, 40000];
    const steelCosts = [200, 500, 1200, 2500, 4500, 8000];
    const crystalCosts = [0, 0, 0, 0, 20, 50];
    const timeHours = [1, 2, 5, 12, 28, 64];
    const builderNums = [100, 150, 200, 300, 400, 500];

    cost = { gold: goldCosts[idx], wood: woodCosts[idx], stone: stoneCosts[idx], steel: steelCosts[idx] };
    crystals = crystalCosts[idx];
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'servants') {
    maxLevel = 7;
    if (newLevel > 7) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Максимальный уровень</h3>
            <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 14 }}>Училище служителей уже {maxLevel} уровня.</p>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const goldCosts = [1500, 4000, 8000, 14000, 22000, 32000];
    const woodCosts = [2500, 6000, 12000, 20000, 32000, 50000];
    const stoneCosts = [1000, 3000, 6000, 12000, 20000, 32000];
    const steelCosts = [300, 800, 1500, 3000, 5000, 8000];
    const timeHours = [12, 24, 48, 96, 192, 384];
    const builderNums = [300, 400, 600, 800, 1000, 1200];
    cost = { gold: goldCosts[idx], wood: woodCosts[idx], stone: stoneCosts[idx], steel: steelCosts[idx] };
    baseTime = timeHours[idx] * 3600;
    need = builderNums[idx];
  } else if (type === 'townhall') {
    maxLevel = 5;
    if (newLevel > 5) {
      return (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(400px, 90vw)', textAlign: 'center', color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
            <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>Ратуша уже максимального 5 уровня</h3>
            <button onClick={onClose} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Закрыть</button>
          </div>
        </div>
      );
    }
    const idx = newLevel - 2;
    const costs = [1000, 2000, 4000, 8000];
    cost = { gold: costs[idx], wood: costs[idx], stone: costs[idx] };
    const builderNums = [50, 70, 100, 150];
    need = builderNums[idx];
    const timeSecs = [100, 720, 10800, 86400];
    baseTime = timeSecs[idx];
  } else {
    const mult = level === 0 ? 1 : level * 0.8;
    for (const [res, val] of Object.entries(info.cost)) {
      cost[res] = Math.floor(val * mult);
    }
    baseTime = info.buildTime;
    need = info.builders;
  }

  const populationForBuilders = Math.max(0, city.population - (type === 'alchemist' ? 15 : (type === 'sawmill' || type === 'quarry' || type === 'goldmine' || type === 'farm' || type === 'steelmine') ? 10 : 0));
  const maxBuilders = Math.max(1, Math.min(need || 1, populationForBuilders || 1));
  const used = need > 0 ? Math.max(0, Math.min(builders, populationForBuilders, need)) : 0;
  const timeSec = baseTime > 0 && used > 0 ? Math.max(1, Math.round(baseTime * need / used)) : baseTime;
    const timeStr = `${String(Math.floor(timeSec / 3600)).padStart(2, '0')}:${String(Math.floor((timeSec % 3600) / 60)).padStart(2, '0')}:${String(timeSec % 60).padStart(2, '0')}`;
  const missing: string[] = [];
  for (const [res, val] of Object.entries(cost)) {
    if ((city as any)[res] < val) missing.push(RESOURCE_NAMES[res] || res);
  }
  const canConfirm = missing.length === 0 && (need === 0 || used > 0) && !loading;

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(460px, 94vw)', boxShadow: '0 16px 50px rgba(0,0,0,0.9)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 18, margin: 0, textAlign: 'center' }}>
            Улучшить «{info.name}»?
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

                {type === 'scout_house' ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
            {(() => {
              const times = [420, 360, 300, 240, 180, 120, 60];
              const fmtT = (s: number) => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
              const cur = times[Math.max(0, Math.min(6, level - 1))];
              const nxt = times[Math.max(0, Math.min(6, newLevel - 1))];
              const limits = [10, 15, 20, 25, 30, 40, 50];
              return (
                <>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 12, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                    <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
                      <img src={unitScoutImg} alt="Разведчик" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                    </div>
                    <div style={{ fontSize: 11, color: '#ffe07a', marginTop: 4 }}>Лимит: {limits[Math.max(0, Math.min(6, level - 1))]}</div>
                    <div style={{ fontSize: 12, color: '#7ec8e3', fontWeight: 700, marginTop: 6 }}>⏳ {fmtT(cur)}</div>
                  </div>
                  <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 12, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                    <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                      <img src={unitScoutImg} alt="Разведчик" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                    </div>
                    <div style={{ fontSize: 11, color: '#ffe07a', marginTop: 4 }}>Лимит: {limits[Math.max(0, Math.min(6, newLevel - 1))]}</div>
                    <div style={{ fontSize: 12, color: '#7dff8a', fontWeight: 700, marginTop: 6 }}>⏳ {fmtT(nxt)}</div>
                  </div>
                </>
              );
            })()}
          </div>
                ) : type === 'merchant_school' ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
            {(() => {
              const times = [3600, 2400, 1500, 900, 600, 300, 120];
              const fmtT = (s: number) => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
              const cur = times[Math.max(0, Math.min(6, level - 1))];
              const nxt = times[Math.max(0, Math.min(6, newLevel - 1))];
              return (
                <>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 12, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                    <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
                      <img src={icoMerchant} alt="Купец" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                    </div>
                    <div style={{ fontSize: 12, color: '#7ec8e3', fontWeight: 700, marginTop: 6 }}>⏳ {fmtT(cur)}</div>
                  </div>
                  <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 12, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                    <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                      <img src={icoMerchant} alt="Купец" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                    </div>
                    <div style={{ fontSize: 12, color: '#7dff8a', fontWeight: 700, marginTop: 6 }}>⏳ {fmtT(nxt)}</div>
                  </div>
                </>
              );
            })()}
          </div>
                ) : type === 'house' ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {level}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                <BuildingVisual type="house" size={56} />
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8', marginBottom: 4 }}>
                Жилых мест: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{100 + 50 * (level - 1)}</span>
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8' }}>
                Прирост: <img src={iconPopulation} alt="" draggable={false} style={{ width: 16, height: 16, verticalAlign: 'middle', objectFit: 'contain' }} /> <span style={{ color: '#7dff8a', fontWeight: 700 }}>{level + 1}/час</span>
              </div>
            </div>
            <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {newLevel}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                <BuildingVisual type="house" size={56} />
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8', marginBottom: 4 }}>
                Жилых мест: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{100 + 50 * (newLevel - 1)}</span>
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8' }}>
                Прирост: <img src={iconPopulation} alt="" draggable={false} style={{ width: 16, height: 16, verticalAlign: 'middle', objectFit: 'contain' }} /> <span style={{ color: '#7dff8a', fontWeight: 700 }}>{newLevel + 1}/час</span>
              </div>
            </div>
          </div>
        ) : type === 'alchemist' ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {level}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                <BuildingVisual type="alchemist" size={56} />
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <img src={icoMonk} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                <span style={{ color: '#7dff8a', fontWeight: 700 }}>{5 * level}/час</span>
              </div>
            </div>
            <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {newLevel}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                <BuildingVisual type="alchemist" size={56} />
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <img src={icoMonk} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                <span style={{ color: '#7dff8a', fontWeight: 700 }}>{5 * newLevel}/час</span>
              </div>
            </div>
          </div>
        ) : type === 'temple' ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {level}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                <BuildingVisual type="temple" size={56} />
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8' }}>
                Воскрешение защитников: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{TEMPLE_RESURRECT_PCT[Math.max(0, Math.min(6, level - 1))]}%</span>
              </div>
            </div>
            <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {newLevel}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                <BuildingVisual type="temple" size={56} />
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8' }}>
                Воскрешение защитников: <span style={{ color: '#7dff8a', fontWeight: 700 }}>{TEMPLE_RESURRECT_PCT[Math.max(0, Math.min(6, newLevel - 1))]}%</span>
              </div>
            </div>
          </div>
        ) : type === 'sawmill' ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {level}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}><BuildingVisual type="sawmill" size={56} /></div>
              <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}><img src={iconWood} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} /><span style={{ color: '#7dff8a', fontWeight: 700 }}>{15 + 3 * (level - 1)}/час</span></div>
            </div>
            <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {newLevel}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}><BuildingVisual type="sawmill" size={56} /></div>
              <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}><img src={iconWood} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} /><span style={{ color: '#7dff8a', fontWeight: 700 }}>{15 + 3 * (newLevel - 1)}/час</span></div>
            </div>
          </div>
        ) : type === 'quarry' ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {level}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}><BuildingVisual type="quarry" size={56} /></div>
              <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}><img src={iconStone} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} /><span style={{ color: '#7dff8a', fontWeight: 700 }}>{15 + 3 * (level - 1)}/час</span></div>
            </div>
            <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {newLevel}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}><BuildingVisual type="quarry" size={56} /></div>
              <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}><img src={iconStone} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} /><span style={{ color: '#7dff8a', fontWeight: 700 }}>{15 + 3 * (newLevel - 1)}/час</span></div>
            </div>
          </div>
        ) : type === 'goldmine' ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {level}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}><BuildingVisual type="goldmine" size={56} /></div>
              <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}><img src={iconGold} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} /><span style={{ color: '#7dff8a', fontWeight: 700 }}>{45 + 9 * (level - 1)}/час</span></div>
            </div>
            <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {newLevel}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}><BuildingVisual type="goldmine" size={56} /></div>
              <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}><img src={iconGold} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} /><span style={{ color: '#7dff8a', fontWeight: 700 }}>{45 + 9 * (newLevel - 1)}/час</span></div>
            </div>
          </div>
                ) : type === 'farm' ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {level}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                <BuildingVisual type="farm" size={56} />
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <img src={iconFood} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                <span style={{ color: '#7dff8a', fontWeight: 700 }}>{15 + 5 * (level - 1)}/час</span>
              </div>
            </div>
            <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {newLevel}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                <BuildingVisual type="farm" size={56} />
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <img src={iconFood} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                <span style={{ color: '#7dff8a', fontWeight: 700 }}>{15 + 5 * (newLevel - 1)}/час</span>
              </div>
            </div>
          </div>
        ) : type === 'steelmine' ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {level}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                <BuildingVisual type="steelmine" size={56} />
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <img src={iconSteel} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                <span style={{ color: '#7dff8a', fontWeight: 700 }}>{6 + 5 * (level - 1)}/час</span>
              </div>
            </div>
            <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {newLevel}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                <BuildingVisual type="steelmine" size={56} />
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <img src={iconSteel} alt="" draggable={false} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                <span style={{ color: '#7dff8a', fontWeight: 700 }}>{6 + 5 * (newLevel - 1)}/час</span>
              </div>
            </div>
          </div>
        ) : type === 'fortification' ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                <BuildingVisual type="fortification" size={56} />
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8', marginBottom: 2 }}>
                Потери противника: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{30 * level} войск</span>
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                Защита гарнизона:
                <img src={icoDefense} alt="" draggable={false} style={{ width: 16, height: 16, objectFit: 'contain' }} />
                <span style={{ color: '#ffe07a', fontWeight: 700 }}>+{1 + level}</span>
              </div>
            </div>
            <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
              <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                <BuildingVisual type="fortification" size={56} />
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8', marginBottom: 2 }}>
                Потери противника: <span style={{ color: '#7dff8a', fontWeight: 700 }}>{30 * newLevel} войск</span>
              </div>
              <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                Защита гарнизона:
                <img src={icoDefense} alt="" draggable={false} style={{ width: 16, height: 16, objectFit: 'contain' }} />
                <span style={{ color: '#7dff8a', fontWeight: 700 }}>+{1 + newLevel}</span>
              </div>
            </div>
          </div>
        ) : type === 'magic_bastion' ? (() => {
          const curPct = MAGIC_BASTION_PCT[Math.max(0, Math.min(6, level - 1))];
          const nxtPct = MAGIC_BASTION_PCT[Math.max(0, Math.min(6, newLevel - 1))];
          const garrisonAttack = (army || []).reduce((sum, a) => {
            const st = UNIT_STATS[a.unit_type as UnitKey];
            const inCity = Math.max(0, (a.count || 0) - (a.shelter_count || 0));
            return sum + (st ? st.attack * inCity : 0);
          }, 0);
          const curAtk = Math.floor(garrisonAttack * curPct / 100);
          const nxtAtk = Math.floor(garrisonAttack * nxtPct / 100);
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}><BuildingVisual type="magic_bastion" size={56} /></div>
                <div title={`Уровень ${level} ⚔ ${curAtk} (${curPct}%)`} style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, cursor: 'help' }}><img src={icoAttack} alt="" draggable={false} style={{ width: 16, height: 16, objectFit: 'contain' }} /><span style={{ color: '#ffe07a', fontWeight: 700 }}>{curAtk}</span></div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}><BuildingVisual type="magic_bastion" size={56} /></div>
                <div title={`Уровень ${newLevel} ⚔ ${nxtAtk} (${nxtPct}%)`} style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, cursor: 'help' }}><img src={icoAttack} alt="" draggable={false} style={{ width: 16, height: 16, objectFit: 'contain' }} /><span style={{ color: '#7dff8a', fontWeight: 700 }}>{nxtAtk}</span></div>
              </div>
            </div>
          );
        })() : type === 'tower' ? (() => {

          const mins = [600, 1100, 2000, 3200, 4800, 7000, 10000];
          const maxs = [700, 1200, 2500, 3900, 5800, 8500, 12000];
          const curIdx = Math.max(0, Math.min(6, level - 1));
          const nxtIdx = Math.max(0, Math.min(6, newLevel - 1));
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}><BuildingVisual type="tower" size={56} /></div>
                <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}><img src={icoAttack} alt="" draggable={false} style={{ width: 16, height: 16, objectFit: 'contain' }} /><span style={{ color: '#ffe07a', fontWeight: 700 }}>{mins[curIdx]} - {maxs[curIdx]}</span></div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}><BuildingVisual type="tower" size={56} /></div>
                <div style={{ fontSize: 12, color: '#d8c8a8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}><img src={icoAttack} alt="" draggable={false} style={{ width: 16, height: 16, objectFit: 'contain' }} /><span style={{ color: '#7dff8a', fontWeight: 700 }}>{mins[nxtIdx]} - {maxs[nxtIdx]}</span></div>
              </div>
            </div>
          );
        })() : type === 'watch_yard' ? (() => {
          const limits = [10, 15, 20, 25, 30, 40, 50];
          const times = [10800, 9000, 7200, 5400, 3600, 3000, 2400];
          const curLim = limits[Math.max(0, Math.min(6, level - 1))];
          const nxtLim = limits[Math.max(0, Math.min(6, newLevel - 1))];
          const curTime = times[Math.max(0, Math.min(6, level - 1))];
          const nxtTime = times[Math.max(0, Math.min(6, newLevel - 1))];
          const fmtT = (s: number) => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 12, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', position: 'relative' }}>
                  <img src={unitWatchmanImg} alt="Дозорный" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                  <span style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 11, fontWeight: 900, color: '#fff', textShadow: '0 1px 3px #000, 0 0 5px #000', lineHeight: 1 }}>{curLim}/{curLim}</span>
                </div>
                <div style={{ fontSize: 12, color: '#7ec8e3', fontWeight: 700, marginTop: 6 }}>⏳ {fmtT(curTime)}</div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 12, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', position: 'relative', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                  <img src={unitWatchmanImg} alt="Дозорный" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                  <span style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 11, fontWeight: 900, color: '#fff', textShadow: '0 1px 3px #000, 0 0 5px #000', lineHeight: 1 }}>{nxtLim}/{nxtLim}</span>
                </div>
                <div style={{ fontSize: 12, color: '#7dff8a', fontWeight: 700, marginTop: 6 }}>⏳ {fmtT(nxtTime)}</div>
              </div>
            </div>
          );
        })() : type === 'discovery_academy' ? (() => {
          const times = [5400, 4800, 4200, 3600, 3000, 2400, 1800];
          const curTime = times[Math.max(0, Math.min(6, level - 1))];
          const nxtTime = times[Math.max(0, Math.min(6, newLevel - 1))];
          const curLim = level;
          const nxtLim = newLevel;
          const fmtT = (s: number) => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 12, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', position: 'relative' }}>
                  <img src={unitResearcherImg} alt="Исследователь" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                  <span style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 11, fontWeight: 900, color: '#fff', textShadow: '0 1px 3px #000, 0 0 5px #000', lineHeight: 1 }}>0/{curLim}</span>
                </div>
                <div style={{ fontSize: 12, color: '#7ec8e3', fontWeight: 700, marginTop: 6 }}>⏳ {fmtT(curTime)}</div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 12, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', position: 'relative', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                  <img src={unitResearcherImg} alt="Исследователь" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                  <span style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 11, fontWeight: 900, color: '#fff', textShadow: '0 1px 3px #000, 0 0 5px #000', lineHeight: 1 }}>0/{nxtLim}</span>
                </div>
                <div style={{ fontSize: 12, color: '#7dff8a', fontWeight: 700, marginTop: 6 }}>⏳ {fmtT(nxtTime)}</div>
              </div>
            </div>
          );
        })() : type === 'monastery' ? (() => {
          const times = [27000, 24600, 22200, 19800, 17400, 15000, 12600];
          const queueLimits = [3, 5, 10, 15, 25, 35, 50];
          const curTime = times[Math.max(0, Math.min(6, level - 1))];
          const nxtTime = times[Math.max(0, Math.min(6, newLevel - 1))];
          const curLim = queueLimits[Math.max(0, Math.min(6, level - 1))];
          const nxtLim = queueLimits[Math.max(0, Math.min(6, newLevel - 1))];
          const fmtT = (s: number) => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                  <img src={unitMonkImg} alt="Монах" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 12, color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmtT(curTime)}</div>
                <div style={{ fontSize: 12, color: '#d8c8a8', marginTop: 4 }}>Лимит заказа: {curLim}</div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                  <img src={unitMonkImg} alt="Монах" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 12, color: '#7dff8a', fontWeight: 700 }}>⏳ {fmtT(nxtTime)}</div>
                <div style={{ fontSize: 12, color: '#d8c8a8', marginTop: 4 }}>Лимит заказа: {nxtLim}</div>
              </div>
            </div>
          );
        })() : type === 'dungeon' ? (() => {
          const curMult = DUNGEON_CAPTURE_MULT[Math.max(0, Math.min(6, level - 1))] || 1;
          const nxtMult = DUNGEON_CAPTURE_MULT[Math.max(0, Math.min(6, newLevel - 1))] || 1;
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                  <BuildingVisual type="dungeon" size={56} />
                </div>
                <div style={{ fontSize: 12, color: '#d8c8a8', marginBottom: 2 }}>
                  Шанс захвата героя: % от потерь противника <span style={{ color: '#ffe07a', fontWeight: 700 }}>x{curMult}</span>
                </div>
                <div style={{ fontSize: 12, color: '#d8c8a8' }}>
                  Вместимость: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{level}</span>
                </div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                  <BuildingVisual type="dungeon" size={56} />
                </div>
                <div style={{ fontSize: 12, color: '#d8c8a8', marginBottom: 2 }}>
                  Шанс захвата героя: % от потерь противника <span style={{ color: '#7dff8a', fontWeight: 700 }}>x{nxtMult}</span>
                </div>
                <div style={{ fontSize: 12, color: '#d8c8a8' }}>
                  Вместимость: <span style={{ color: '#7dff8a', fontWeight: 700 }}>{newLevel}</span>
                </div>
              </div>
            </div>
          );
        })() : type === 'archer_barracks' ? (() => {
          const curTime = [10800, 9600, 8400, 7200, 6000, 4800, 3600][Math.max(0, Math.min(6, level - 1))];
          const nxtTime = [10800, 9600, 8400, 7200, 6000, 4800, 3600][Math.max(0, Math.min(6, newLevel - 1))];
          const curLim = [4, 8, 12, 18, 25, 35, 45][Math.max(0, Math.min(6, level - 1))];
          const nxtLim = [4, 8, 12, 18, 25, 35, 45][Math.max(0, Math.min(6, newLevel - 1))];
          const fmtT = (s: number) => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                  <img src={unitArcherImg} alt="Стрелок" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 12, color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmtT(curTime)}</div>
                <div style={{ fontSize: 12, color: '#d8c8a8', marginTop: 4 }}>Лимит заказа: {curLim}</div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                  <img src={unitArcherImg} alt="Стрелок" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 12, color: '#7dff8a', fontWeight: 700 }}>⏳ {fmtT(nxtTime)}</div>
                <div style={{ fontSize: 12, color: '#d8c8a8', marginTop: 4 }}>Лимит заказа: {nxtLim}</div>
              </div>
            </div>
          );
        })() : type === 'sky_academy' ? (() => {
          const curTime = [7200, 6300, 5400, 4500, 3600, 2700, 2100][Math.max(0, Math.min(6, level - 1))];
          const nxtTime = [7200, 6300, 5400, 4500, 3600, 2700, 2100][Math.max(0, Math.min(6, newLevel - 1))];
          const curLim = [5, 10, 15, 20, 30, 50, 75][Math.max(0, Math.min(6, level - 1))];
          const nxtLim = [5, 10, 15, 20, 30, 50, 75][Math.max(0, Math.min(6, newLevel - 1))];
          const fmtT = (s: number) => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                  <img src={unitSkyImg} alt="Летающий" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 12, color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmtT(curTime)}</div>
                <div style={{ fontSize: 12, color: '#d8c8a8', marginTop: 4 }}>Лимит заказа: {curLim}</div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                  <img src={unitSkyImg} alt="Летающий" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 12, color: '#7dff8a', fontWeight: 700 }}>⏳ {fmtT(nxtTime)}</div>
                <div style={{ fontSize: 12, color: '#d8c8a8', marginTop: 4 }}>Лимит заказа: {nxtLim}</div>
              </div>
            </div>
          );
        })() : type === 'servants' ? (() => {
          const times = [1200, 1080, 960, 840, 720, 600, 480];
          const queueLimits = [30, 45, 70, 100, 150, 220, 300];
          const curTime = times[Math.max(0, Math.min(6, level - 1))];
          const nxtTime = times[Math.max(0, Math.min(6, newLevel - 1))];
          const curLim = queueLimits[Math.max(0, Math.min(6, level - 1))];
          const nxtLim = queueLimits[Math.max(0, Math.min(6, newLevel - 1))];
          const fmtT = (sec: number) => {
            const s = Math.max(0, Math.round(sec));
            return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
          };
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                  <img src={unitServantsImg} alt="Служитель" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 12, color: '#d8c8a8', marginBottom: 2 }}>⏳ {fmtT(curTime)}</div>
                <div style={{ fontSize: 12, color: '#d8c8a8' }}>Лимит заказа: {curLim}</div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                  <img src={unitServantsImg} alt="Служитель" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 12, color: '#7dff8a', fontWeight: 700 }}>⏳ {fmtT(nxtTime)}</div>
                <div style={{ fontSize: 12, color: '#d8c8a8', marginTop: 4 }}>Лимит заказа: {nxtLim}</div>
              </div>
            </div>
          );
        })() : type === 'sword_academy' ? (() => {

          const times = [1800, 1620, 1440, 1260, 1080, 900, 720];
          const queueLimits = [20, 30, 45, 60, 80, 100, 150];
          const curTime = times[Math.max(0, Math.min(6, level - 1))];
          const nxtTime = times[Math.max(0, Math.min(6, newLevel - 1))];
          const curLim = queueLimits[Math.max(0, Math.min(6, level - 1))];
          const nxtLim = queueLimits[Math.max(0, Math.min(6, newLevel - 1))];
          const fmtT = (sec: number) => {
            const s = Math.max(0, Math.round(sec));
            return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
          };
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                  <img src={unitWarriorImg} alt="Воин" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 12, color: '#d8c8a8', marginBottom: 2 }}>⏳ {fmtT(curTime)}</div>
                <div style={{ fontSize: 12, color: '#d8c8a8' }}>Лимит заказа: {curLim}</div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                  <img src={unitWarriorImg} alt="Воин" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 12, color: '#7dff8a', fontWeight: 700 }}>⏳ {fmtT(nxtTime)}</div>
                <div style={{ fontSize: 12, color: '#d8c8a8', marginTop: 4 }}>Лимит заказа: {nxtLim}</div>
              </div>
            </div>
          );
        })() : type === 'cavalry_barracks' ? (() => {
          const times = [3600, 3240, 2880, 2520, 2160, 1800, 1440];
          const queueLimits = [10, 20, 35, 50, 70, 90, 110];
          const curTime = times[Math.max(0, Math.min(6, level - 1))];
          const nxtTime = times[Math.max(0, Math.min(6, newLevel - 1))];
          const curLim = queueLimits[Math.max(0, Math.min(6, level - 1))];
          const nxtLim = queueLimits[Math.max(0, Math.min(6, newLevel - 1))];
          const fmtT = (sec: number) => {
            const s = Math.max(0, Math.round(sec));
            return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
          };
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                  <img src={unitCavalryImg} alt="Всадник" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 12, color: '#d8c8a8', marginBottom: 2 }}>⏳ {fmtT(curTime)}</div>
                <div style={{ fontSize: 12, color: '#d8c8a8' }}>Лимит заказа: {curLim}</div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                  <img src={unitCavalryImg} alt="Всадник" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                </div>
                <div style={{ fontSize: 12, color: '#7dff8a', fontWeight: 700 }}>⏳ {fmtT(nxtTime)}</div>
                <div style={{ fontSize: 12, color: '#d8c8a8' }}>Лимит заказа: {nxtLim}</div>
              </div>
            </div>
          );
        })() : type === 'market' ? (() => {
          const caps = [3000, 6000, 12000, 24000, 48000, 72000, 144000];
          const capCur = caps[Math.max(0, Math.min(6, level - 1))];
          const capNxt = caps[Math.max(0, Math.min(6, newLevel - 1))];
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                  <BuildingVisual type="market" size={56} />
                </div>
                <div style={{ fontSize: 12, color: '#d8c8a8' }}>
                  Вмещает ресурсы: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{capCur}</span>
                </div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                  <BuildingVisual type="market" size={56} />
                </div>
                <div style={{ fontSize: 12, color: '#d8c8a8' }}>
                  Вмещает ресурсы: <span style={{ color: '#7dff8a', fontWeight: 700 }}>{capNxt}</span>
                </div>
              </div>
            </div>
          );
        })() : type === 'vault' ? (() => {
          const caps = [10, 20, 35, 50, 70, 90, 150];
          const capCur = caps[Math.max(0, Math.min(6, level - 1))];
          const capNxt = caps[Math.max(0, Math.min(6, newLevel - 1))];
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                  <BuildingVisual type="vault" size={56} />
                </div>
                <div style={{ fontSize: 12, color: '#d8c8a8' }}>
                  Вместимость: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{capCur}</span>
                </div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                  <BuildingVisual type="vault" size={56} />
                </div>
                <div style={{ fontSize: 12, color: '#d8c8a8' }}>
                  Вместимость: <span style={{ color: '#7dff8a', fontWeight: 700 }}>{capNxt}</span>
                </div>
              </div>
            </div>
          );
        })() : type === 'warehouse' ? (() => {

          const caps = [20000, 40000, 60000, 80000, 120000, 200000, 300000];
          const capCur = caps[Math.max(0, Math.min(6, level - 1))];
          const capNxt = caps[Math.max(0, Math.min(6, newLevel - 1))];
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                  <BuildingVisual type="warehouse" size={56} />
                </div>
                <div style={{ fontSize: 12, color: '#d8c8a8' }}>
                  Вмещает ресурсы: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{capCur}</span>
                </div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 8 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                  <BuildingVisual type="warehouse" size={56} />
                </div>
                <div style={{ fontSize: 12, color: '#d8c8a8' }}>
                  Вмещает ресурсы: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{capNxt}</span>
                </div>
              </div>
            </div>
          );
        })() : type === 'reflection_chamber' ? (() => {
          const times = [14400, 10800, 7200, 3600, 1800, 900, 450];
          const limits = [4, 6, 8, 10, 12, 14, 16];
          const fmtT = (s: number) => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
          const cur = times[Math.max(0, Math.min(6, level - 1))];
          const nxt = times[Math.max(0, Math.min(6, newLevel - 1))];
          const curLim = limits[Math.max(0, Math.min(6, level - 1))];
          const nxtLim = limits[Math.max(0, Math.min(6, newLevel - 1))];
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', position: 'relative' }}>
                  <img src={unitReflectorImg} alt="Отражатель" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                  <span style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 11, fontWeight: 900, color: '#fff', textShadow: '0 1px 3px #000, 0 0 5px #000', lineHeight: 1 }}>{curLim}/{curLim}</span>
                </div>
                <div style={{ fontSize: 12, color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmtT(cur)}</div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', position: 'relative', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                  <img src={unitReflectorImg} alt="Отражатель" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                  <span style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 11, fontWeight: 900, color: '#fff', textShadow: '0 1px 3px #000, 0 0 5px #000', lineHeight: 1 }}>{curLim}/{nxtLim}</span>
                </div>
                <div style={{ fontSize: 12, color: '#7dff8a', fontWeight: 700 }}>⏳ {fmtT(nxt)}</div>
              </div>
            </div>
          );
        })() : type === 'vision_sanctuary' ? (() => {
          const times = [500, 300, 180, 50, 15, 10, 5];
          const limits = [4, 6, 8, 10, 12, 14, 16];
          const fmtT = (sec: number) => `${String(Math.floor(sec / 3600)).padStart(2, '0')}:${String(Math.floor((sec % 3600) / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
          const cur = times[Math.max(0, Math.min(6, level - 1))];
          const nxt = times[Math.max(0, Math.min(6, newLevel - 1))];
          const curLim = limits[Math.max(0, Math.min(6, level - 1))];
          const nxtLim = limits[Math.max(0, Math.min(6, newLevel - 1))];
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, padding: '4px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {level}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #5c4522', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', position: 'relative' }}>
                  <img src={unitSeerImg} alt="Провидец" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                  <span style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 11, fontWeight: 900, color: '#fff', textShadow: '0 1px 3px #000, 0 0 5px #000', lineHeight: 1 }}>{curLim}/{curLim}</span>
                </div>
                <div style={{ fontSize: 12, color: '#7ec8e3', fontWeight: 700 }}>⏳ {fmtT(cur)}</div>
              </div>
              <div style={{ fontSize: 32, color: '#ffe07a', fontWeight: 700 }}>→</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, color: '#c8b898', marginBottom: 6 }}>Уровень {newLevel}</div>
                <div style={{ width: 80, height: 80, background: 'rgba(14,20,16,0.75)', border: '2px solid #c9a227', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', position: 'relative', boxShadow: '0 0 12px rgba(201,162,39,0.5)' }}>
                  <img src={unitSeerImg} alt="Провидец" draggable={false} style={{ width: 56, height: 56, objectFit: 'contain' }} />
                  <span style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 11, fontWeight: 900, color: '#fff', textShadow: '0 1px 3px #000, 0 0 5px #000', lineHeight: 1 }}>{curLim}/{nxtLim}</span>
                </div>
                <div style={{ fontSize: 12, color: '#7dff8a', fontWeight: 700 }}>⏳ {fmtT(nxt)}</div>
              </div>
            </div>
          );
        })() : (
          <div style={{ textAlign: 'center', fontSize: 14, color: '#c8b898' }}>
            Уровень {level} → <span style={{ color: '#ffe07a', fontWeight: 700 }}>{newLevel}</span>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', justifyContent: 'center', fontSize: 13 }}>
          <span style={{ color: '#e8c547', fontWeight: 700 }}>Стоимость:</span>
          {Object.entries(cost).map(([res, val]) => (
            <span key={res} style={{ display: 'flex', alignItems: 'center', gap: 4, color: (city as any)[res] < val ? '#ff5a4a' : '#ffe07a', fontWeight: 700 }}>
              {RESOURCE_ICONS[res] && <img src={RESOURCE_ICONS[res]} alt={res} style={{ width: 18, height: 18, objectFit: 'contain' }} />}
              {val}
            </span>
          ))}
          {crystals > 0 && (
            <span style={{ color: '#7ec8e3', fontWeight: 700 }}>+ {crystals} кристаллов</span>
          )}
        </div>

        <div style={{ textAlign: 'center', fontSize: 13 }}>
          <span style={{ color: '#c8b898' }}>Время: </span>
          <span style={{ color: '#7ec8e3', fontWeight: 700 }}>⏳ {timeStr}</span>
          
        </div>

        {(type === 'sawmill' || type === 'quarry' || type === 'goldmine' || type === 'farm' || type === 'steelmine') && (
          <div style={{ marginBottom: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
              <span style={{ color: '#e8c547' }}>Рабочие</span>
              <span style={{ color: '#d8c8a8', fontWeight: 700 }}>{10 * level} / {10 * level}</span>
            </div>
            <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', opacity: 0.5 }} />
          </div>
        )}

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#e8c547' }}>Строители</span>
            <span style={{ color: '#d8c8a8', fontWeight: 700 }}>{used} / {need}</span>
          </div>
          <input
            type="range"
            min={1}
            max={maxBuilders}
            value={Math.max(1, used)}
            onChange={(e) => setBuilders(Math.max(1, Math.min(Number(e.target.value), populationForBuilders || 1)))}
            style={{ width: '100%', accentColor: '#c9a227', cursor: 'pointer' }}
          />
          
        </div>

        {missing.length > 0 && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>
            Не хватает: {missing.join(', ')}
          </div>
        )}
        {error && (
          <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 4 }}>
                    <button
            disabled={!canConfirm}
            onClick={() => onConfirm(used)}
            style={{ padding: '10px 26px', background: canConfirm ? 'linear-gradient(180deg, #f5d76e, #b8860b)' : '#3a2a18', color: canConfirm ? '#1a1410' : '#8a7a5a', border: '2px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 14, cursor: canConfirm ? 'pointer' : 'not-allowed', opacity: canConfirm ? 1 : 0.6 }}
          >
            {loading ? '...' : 'Улучшить'}
          </button>
          <button
            disabled
            title="Доступно с премиумом"
            style={{ padding: '10px 22px', background: '#2a2018', color: '#6a5a3a', border: '2px solid #4a3a26', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 14, cursor: 'not-allowed', opacity: 0.7 }}
          >
            В очередь
          </button>
          <button
            onClick={onClose}
            style={{ padding: '10px 26px', background: 'rgba(60,40,20,0.8)', color: '#e8c547', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}
          >
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
}
function TownhallEnterModal({
  info, lvl, city, buildings, army, race, onClose,
}: {
  info: BuildingInfo;
  lvl: number;
  city: City;
  buildings: Building[];
  army: Army[];
  race: string;
  onClose: () => void;
}) {
  const [dist, setDist] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem('storageDist_v1');
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === 'object') {
          return { gold: p.gold ?? 0.2, wood: p.wood ?? 0.2, stone: p.stone ?? 0.2, food: p.food ?? 0.2, steel: p.steel ?? 0.2 };
        }
      }
    } catch {}
    return { gold: 0.2, wood: 0.2, stone: 0.2, food: 0.2, steel: 0.2 };
  });
  const [subTab, setSubTab] = useState<string | null>(null);
  const [retreatPct, setRetreatPct] = useState<number>(() => {
    try { const v = localStorage.getItem('retreatPct_v1'); return v ? Number(v) : 50; } catch { return 50; }
  });
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [hint, setHint] = useState<{ x: number; y: number; content: React.ReactNode } | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const showHint = (e: React.MouseEvent, content: React.ReactNode) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setHint({ x: rect.left + rect.width / 2, y: rect.top - 8, content });
  };
  const hideHint = () => setHint(null);

  const applyDist = () => {
    try { localStorage.setItem('storageDist_v1', JSON.stringify(dist)); } catch {}
    alert('Распределение складов сохранено');
  };
  const applyRetreat = () => {
    try { localStorage.setItem('retreatPct_v1', String(retreatPct)); } catch {}
    alert('Настройка отступления сохранена');
  };

  useEffect(() => {
    if (dragIdx === null) return;
    const onMove = (e: PointerEvent) => {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let ang = Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI + 90;
      if (ang < 0) ang += 360;
      const frac = ang / 360;
      setDist(prev => {
        const arr = RES_KEYS.map(k => prev[k]);
        const h = dragIdx;
        const prevIdx = (h + 4) % 5;
        const nextIdx = h % 5;
        let start = 0;
        for (let k = 0; k < prevIdx; k++) start += arr[k];
        if (h === 0) start = 0;
        const S = arr[prevIdx] + arr[nextIdx];
        if (S <= 0.04) return prev;
        let newPrev = frac - start;
        newPrev = Math.max(0.02, Math.min(S - 0.02, newPrev));
        const newNext = S - newPrev;
        arr[prevIdx] = newPrev;
        arr[nextIdx] = newNext;
        const sum = arr.reduce((s, v) => s + v, 0) || 1;
        const norm: Record<string, number> = {};
        RES_KEYS.forEach((k, i) => norm[k] = arr[i] / sum);
        return norm;
      });
    };
    const onUp = () => setDragIdx(null);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [dragIdx]);

  const raceMult = (res: string) => {
    if (race === 'human' && res === 'gold') return 1.2;
    if (race === 'dwarf' && res === 'wood') return 1.2;
    if (race === 'barbarian' && res === 'stone') return 1.2;
    if (race === 'orc' && res === 'steel') return 1.2;
    return 1;
  };

  let incGold = 0, incWood = 0, incStone = 0, incFood = 0, incSteel = 0;
  for (const b of buildings) {
    if (b.level <= 0) continue;
    if (b.type === 'sawmill') {
      const sw = (b as any).workers || 0; const maxSW = 10 * b.level; const baseSW = 15 + 3 * (b.level - 1);
      if (maxSW > 0 && sw > 0) incWood += Math.floor(baseSW * (sw / maxSW));
    }
    if (b.type === 'quarry') {
      const sw = (b as any).workers || 0; const maxSW = 10 * b.level; const baseSW = 15 + 3 * (b.level - 1);
      if (maxSW > 0 && sw > 0) incStone += Math.floor(baseSW * (sw / maxSW));
    }
    if (b.type === 'farm') {
      const sw = (b as any).workers || 0; const maxSW = 10 * b.level; const baseSW = 15 + 5 * (b.level - 1);
      if (maxSW > 0 && sw > 0) incFood += Math.floor(baseSW * (sw / maxSW));
    }
    if (b.type === 'goldmine') {
      const sw = (b as any).workers || 0; const maxSW = 10 * b.level; const baseSW = 45 + 9 * (b.level - 1);
      if (maxSW > 0 && sw > 0) incGold += Math.floor(baseSW * (sw / maxSW));
    }
    if (b.type === 'steelmine') {
      const sw = (b as any).workers || 0; const maxSW = 10 * b.level; const baseSW = 6 + 5 * (b.level - 1);
      if (maxSW > 0 && sw > 0) incSteel += Math.floor(baseSW * (sw / maxSW));
    }
  }
  incGold = Math.floor(incGold * raceMult('gold'));
  incWood = Math.floor(incWood * raceMult('wood'));
  incStone = Math.floor(incStone * raceMult('stone'));
  incFood = Math.floor(incFood * raceMult('food'));
  incSteel = Math.floor(incSteel * raceMult('steel'));

  const SALARY_RATES: Record<string, number> = { servants: 0.1, warrior: 0.4, cavalry: 0.6, sky: 0.7, archer: 0.9, monk: 6.1 };
  let salaryGold = 0;
  for (const a of army) {
    const rate = SALARY_RATES[a.unit_type as string];
    if (rate) salaryGold += (a.count || 0) * rate;
  }
  salaryGold = Math.round(salaryGold);

  const storageLimit = city.storage_limit || 0;
  const limGold = Math.floor(storageLimit * dist.gold);
  const limWood = Math.floor(storageLimit * dist.wood);
  const limStone = Math.floor(storageLimit * dist.stone);
  const limFood = Math.floor(storageLimit * dist.food);
  const limSteel = Math.floor(storageLimit * dist.steel);

  const totalCurrent = Math.floor((city.gold || 0) + (city.wood || 0) + (city.stone || 0) + (city.food || 0) + (city.steel || 0));

  const calc = (current: number, limit: number, inc: number, salary: number) => {
    const over = limit > 0 && current >= limit;
    const decay = over ? Math.ceil((current - limit) * 0.02) : 0;
    const gain = over ? 0 : inc;
    const net = gain - salary - decay;
    return { current, limit, gain, decay, net, over };
  };
  const gCalc = calc(city.gold || 0, limGold, incGold, salaryGold);
  const wCalc = calc(city.wood || 0, limWood, incWood, 0);
  const sCalc = calc(city.stone || 0, limStone, incStone, 0);
  const fCalc = calc(city.food || 0, limFood, incFood, 0);
  const stCalc = calc(city.steel || 0, limSteel, incSteel, 0);

  const totalDecay = gCalc.decay + wCalc.decay + sCalc.decay + fCalc.decay + stCalc.decay;
  const totalGain = gCalc.gain + wCalc.gain + sCalc.gain + fCalc.gain + stCalc.gain;
  const anyOver = gCalc.over || wCalc.over || sCalc.over || fCalc.over || stCalc.over;

  const popOver = city.max_population > 0 && city.population >= city.max_population;
  const popDecay = popOver ? Math.ceil((city.population - city.max_population) * 0.05) : 0;
  const thGrowthTable = [1, 2, 5, 12, 26];
const thGrowth = thGrowthTable[Math.min(4, Math.max(0, lvl - 1))] || 1;
const housesGrowth = buildings.filter(b => b.type === 'house').reduce((s, h) => s + (h.level + 1), 0);
const popNet = popOver ? -popDecay : (city.population < city.max_population ? (thGrowth + housesGrowth) : 0);

  const resRows = [
    { key: 'gold', name: 'Золото', icon: iconGold, current: city.gold || 0, limit: limGold, net: gCalc.net },
    { key: 'wood', name: 'Дерево', icon: iconWood, current: city.wood || 0, limit: limWood, net: wCalc.net },
    { key: 'stone', name: 'Камень', icon: iconStone, current: city.stone || 0, limit: limStone, net: sCalc.net },
    { key: 'food', name: 'Еда', icon: iconFood, current: city.food || 0, limit: limFood, net: fCalc.net },
    { key: 'steel', name: 'Сталь', icon: iconSteel, current: city.steel || 0, limit: limSteel, net: stCalc.net },
  ];

  const colors: Record<string, string> = {
    gold: '#d99b26', wood: '#4e8f3a', stone: '#5a5a5a', food: '#e8c547', steel: '#8a5aa8',
  };
  const resNames: Record<string, string> = { gold: 'Золото', wood: 'Дерево', stone: 'Камень', food: 'Еда', steel: 'Сталь' };

  const cx = 110, cy = 110, R = 88;
  let cum = 0;
  const slices = RES_KEYS.map((k) => {
    const start = cum;
    const end = cum + dist[k];
    cum = end;
    const a0 = (-90 + start * 360) * Math.PI / 180;
    const a1 = (-90 + end * 360) * Math.PI / 180;
    const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0);
    const x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
    const large = end - start > 0.5 ? 1 : 0;
    const d = `M ${cx} ${cy} L ${x0} ${y0} A ${R} ${R} 0 ${large} 1 ${x1} ${y1} Z`;
    return { key: k, d, color: colors[k] };
  });

  const handles = RES_KEYS.map((_, idx) => {
    let angleFrac = 0;
    if (idx === 0) angleFrac = 0;
    else {
      let s = 0;
      for (let j = 0; j < idx; j++) s += dist[RES_KEYS[j]];
      angleFrac = s;
    }
    const a = (-90 + angleFrac * 360) * Math.PI / 180;
    return { idx, hx: cx + R * Math.cos(a), hy: cy + R * Math.sin(a) };
  });

  const warehouses = buildings.filter(b => b.type === 'warehouse');
  const houses = buildings.filter(b => b.type === 'house');
  const defenses = buildings.filter(b => b.type === 'tower' || b.type === 'fortification' || b.type === 'magic_bastion');

  const smallBtn = (label: string, key: string, icon?: string) => (
    <button
      onClick={() => setSubTab(subTab === key ? null : key)}
      title={label}
      style={{
        padding: '5px 10px',
        background: subTab === key ? 'linear-gradient(180deg, #ffe08a, #c9972b)' : 'linear-gradient(180deg, #3a2a18, #1f1408)',
        color: subTab === key ? '#1a1410' : '#ffe07a',
        border: '1px solid #c9a227', borderRadius: 6,
        fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 12, cursor: 'pointer',
      }}
    >
      {icon ? icon + ' ' : ''}{label}
    </button>
  );

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 16, padding: '18px 22px', width: 'min(860px, 95vw)', maxHeight: '92vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.9)', display: 'flex', flexDirection: 'column', gap: 12, color: '#f0e6d2', fontFamily: 'Georgia, serif' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
          <div style={{ width: 28 }} />
          <h3 style={{ color: '#ffe07a', fontSize: 20, textAlign: 'center', margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.9)' }}>
            {info.name} · ур. {lvl}
          </h3>
          <button onClick={onClose} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14, fontFamily: 'Georgia, serif', lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src={townhallImg} alt="Ратуша" draggable={false} style={{ width: 110, height: 110, objectFit: 'contain', filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.7))' }} />
        </div>

        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 320, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 12, padding: '10px 14px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ color: '#e8c547', borderBottom: '1px solid #5c4522' }}>
                  <th style={{ textAlign: 'left', padding: '4px 4px' }} />
                  {resRows.map(r => (
                    <th key={r.key} style={{ textAlign: 'center', padding: '4px 4px' }}>
                      <img src={r.icon} alt={r.name} style={{ width: 20, height: 20, objectFit: 'contain' }} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr
                  style={{ borderBottom: '1px solid #2a2018', cursor: 'help' }}
                  onMouseEnter={(e) => showHint(e,
                    <div>
                      <div style={{ color: '#ffe07a', fontWeight: 700, marginBottom: 6 }}>Добыча в час</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 2 }}>
                        <span style={{ color: '#d8c8a8' }}>Расхищение ресурсов</span>
                        <span style={{ color: '#ff5a4a', fontWeight: 700 }}>−{totalDecay}/час</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 2 }}>
                        <span style={{ color: '#d8c8a8' }}>Жалование войск</span>
                        <span style={{ color: '#ff5a4a', fontWeight: 700 }}>−{salaryGold}/час</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                        <span style={{ color: '#d8c8a8' }}>Сбор</span>
                        <span style={{ color: anyOver ? '#a89878' : '#7dff8a', fontWeight: 700 }}>{anyOver ? 0 : totalGain}/час</span>
                      </div>
                      {anyOver && <div style={{ color: '#ffb0a0', fontSize: 11, marginTop: 6 }}>Склады переполнены</div>}
                    </div>
                  )}
                  onMouseLeave={hideHint}
                >
                  <td style={{ padding: '6px 4px', color: '#c8b898' }}>Добыча в час</td>
                  {resRows.map(r => (
                    <td key={r.key} style={{ padding: '6px 4px', textAlign: 'center', color: r.net < 0 ? '#ff5a4a' : '#7dff8a', fontWeight: 700 }}>{r.net}</td>
                  ))}
                </tr>
                <tr
                  style={{ cursor: 'help' }}
                  onMouseEnter={(e) => showHint(e,
                    <div>
                      <div style={{ color: '#ffe07a', fontWeight: 700, marginBottom: 6 }}>Вместимость складов</div>
                      {warehouses.length === 0 ? (
                        <div style={{ color: '#a89878' }}>Нет складов</div>
                      ) : warehouses.map(w => {
                        const caps = [20000, 40000, 60000, 80000, 120000, 200000, 300000];
                        const cap = caps[Math.max(0, Math.min(6, w.level - 1))] || 20000;
                        return (
                          <div key={w.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 2 }}>
                            <span style={{ color: '#d8c8a8' }}>Склад ур.{w.level}</span>
                            <span style={{ color: '#ffe07a', fontWeight: 700 }}>{cap}</span>
                          </div>
                        );
                      })}
                      <div style={{ borderTop: '1px solid #5c4522', marginTop: 4, paddingTop: 4, display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                        <span style={{ color: '#e8c547', fontWeight: 700 }}>Итого</span>
                        <span style={{ color: '#e8c547', fontWeight: 700 }}>{storageLimit}</span>
                      </div>
                    </div>
                  )}
                  onMouseLeave={hideHint}
                >
                  <td style={{ padding: '6px 4px', color: '#c8b898' }}>Вместимость складов</td>
                  {resRows.map(r => (
                    <td key={r.key} style={{ padding: '6px 4px', textAlign: 'center', color: r.current >= r.limit ? '#ff5a4a' : '#7dff8a', fontWeight: 700 }}>{r.limit}</td>
                  ))}
                </tr>
              </tbody>
            </table>
            <div
              style={{ marginTop: 10, fontSize: 13, color: '#c8b898', cursor: 'help' }}
              onMouseEnter={(e) => showHint(e,
                <div>
                  <div style={{ color: '#ffe07a', fontWeight: 700, marginBottom: 6 }}>Объем складов</div>
                  {warehouses.map(w => {
                    const caps = [20000, 40000, 60000, 80000, 120000, 200000, 300000];
                    const cap = caps[Math.max(0, Math.min(6, w.level - 1))] || 20000;
                    return (
                      <div key={w.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 2 }}>
                        <span style={{ color: '#d8c8a8' }}>Склад ур.{w.level}</span>
                        <span style={{ color: '#ffe07a', fontWeight: 700 }}>{cap}</span>
                      </div>
                    );
                  })}
                  <div style={{ borderTop: '1px solid #5c4522', marginTop: 4, paddingTop: 4, display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                    <span style={{ color: '#e8c547', fontWeight: 700 }}>Итого</span>
                    <span style={{ color: '#e8c547', fontWeight: 700 }}>{storageLimit}</span>
                  </div>
                </div>
              )}
              onMouseLeave={hideHint}
            >
              Объем складов: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{totalCurrent}</span> / <span style={{ color: '#ffe07a', fontWeight: 700 }}>{storageLimit}</span>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>
              {smallBtn('Город', 'city', '🏰')}
              {smallBtn('Склады', 'wh', '📦')}
              {smallBtn('Жилища', 'houses', '🏠')}
              {smallBtn('Жилые места', 'pop', '👥')}
              {smallBtn('Защита', 'def', '🛡')}
            </div>
            {subTab && (
              <div style={{ marginTop: 8, background: 'rgba(0,0,0,0.35)', border: '1px solid #4a3a26', borderRadius: 8, padding: 8, maxHeight: 130, overflowY: 'auto', fontSize: 12 }}>
                {subTab === 'city' && <div style={{ color: '#d8c8a8' }}>Город: {city.name}, уровень ратуши: {lvl}, построек: {buildings.length}</div>}
                {subTab === 'wh' && (warehouses.length === 0 ? <div style={{ color: '#a89878' }}>Нет складов</div> : warehouses.map(w => {
                  const caps = [20000, 40000, 60000, 80000, 120000, 200000, 300000];
                  const cap = caps[Math.max(0, Math.min(6, w.level - 1))] || 20000;
                  return <div key={w.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0', color: '#d8c8a8' }}><span>Склад ур.{w.level}</span><span style={{ color: '#ffe07a' }}>{cap}</span></div>;
                }))}
                {subTab === 'houses' && (houses.length === 0 ? <div style={{ color: '#a89878' }}>Нет жилищ</div> : houses.map(h => (
                  <div key={h.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0', color: '#d8c8a8' }}><span>Жилище ур.{h.level}</span><span style={{ color: '#ffe07a' }}>{50 * h.level + 50}</span></div>
                )))}
                {subTab === 'pop' && (
                  <div style={{ color: '#d8c8a8' }}>
                    Население: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{city.population}</span> / {city.max_population}
                    {popOver && <span style={{ color: '#ff5a4a' }}> (переполнено, −{popDecay}/час)</span>}
                  </div>
                )}
                {subTab === 'def' && (defenses.length === 0 ? <div style={{ color: '#a89878' }}>Нет защитных зданий</div> : defenses.map(d => (
                  <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0', color: '#d8c8a8' }}><span>{BUILDING_NAMES[d.type].name} ур.{d.level}</span></div>
                )))}
              </div>
            )}
          </div>

          <div style={{ width: 250, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <svg ref={svgRef} width="220" height="220" viewBox="0 0 220 220" style={{ cursor: 'pointer', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.8))' }}>
              {slices.map(s => {
                const row = resRows.find(r => r.key === s.key);
                const cur = row?.current ?? 0;
                const lim = row?.limit ?? 0;
                return (
                  <path
                    key={s.key}
                    d={s.d}
                    fill={s.color}
                    stroke="#1a1208"
                    strokeWidth="1.5"
                    onMouseEnter={(e) => showHint(e,
                      <div>
                        <div style={{ color: '#ffe07a', fontWeight: 700, marginBottom: 4 }}>{resNames[s.key]}</div>
                        <div style={{ color: '#d8c8a8' }}>Есть: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{Math.floor(cur)}</span></div>
                        <div style={{ color: '#d8c8a8' }}>Лимит: <span style={{ color: '#7dff8a', fontWeight: 700 }}>{lim}</span></div>
                      </div>
                    )}
                    onMouseLeave={hideHint}
                  />
                );
              })}
              {handles.map(h => (
                <circle
                  key={h.idx}
                  cx={h.hx} cy={h.hy} r={7}
                  fill="#ffe07a"
                  stroke="#5c4522"
                  strokeWidth="2"
                  onPointerDown={(e) => { e.preventDefault(); setDragIdx(h.idx); }}
                />
              ))}
            </svg>
            <button
              onClick={applyDist}
              style={{ padding: '6px 22px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
            >
              Применить
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <div
            style={{ flex: 1, minWidth: 200, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: '8px 12px', fontSize: 13, cursor: 'help' }}
            onMouseEnter={(e) => showHint(e,
              <div>
                <div style={{ color: '#ffe07a', fontWeight: 700, marginBottom: 6 }}>Прирост населения</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 2 }}>
                  <span style={{ color: '#d8c8a8' }}>Ратуша ур.{lvl}</span>
                  <span style={{ color: '#7dff8a', fontWeight: 700 }}>{popOver ? 0 : thGrowth}/час</span>
                </div>
                {houses.map(h => (
                  <div key={h.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 2 }}>
                    <span style={{ color: '#d8c8a8' }}>Жилище ур.{h.level}</span>
                    <span style={{ color: '#7dff8a', fontWeight: 700 }}>{popOver ? 0 : h.level + 1}/час</span>
                  </div>
                ))}
                {popOver && (
                  <div style={{ color: '#ff5a4a', fontWeight: 700, marginTop: 4 }}>Нехватка жилищ −{popDecay}/час</div>
                )}
              </div>
            )}
            onMouseLeave={hideHint}
          >
            <div>Прирост в час: <span style={{ color: popNet < 0 ? '#ff5a4a' : '#7dff8a', fontWeight: 700 }}>{popNet}</span></div>
            <div style={{ marginTop: 4 }}>Жилых мест: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{city.population}</span> / {city.max_population}</div>
          </div>
          <div style={{ flex: 1, minWidth: 120, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: '8px 12px', fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <img src={icoAttack} alt="" style={{ width: 18, height: 18, objectFit: 'contain' }} />
            <span style={{ color: '#ffe07a', fontWeight: 700 }}>0 / 0</span>
          </div>
          <div style={{ flex: 1, minWidth: 200, background: 'rgba(14,20,16,0.75)', border: '1px solid #5c4522', borderRadius: 10, padding: '8px 12px', fontSize: 13 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <span>Отступать при потерях</span>
              <input type="number" min={0} max={100} value={retreatPct} onChange={(e) => setRetreatPct(Number(e.target.value) || 0)} style={{ width: 54, padding: '3px 6px', background: '#0e1a14', color: '#e8f6ff', border: '1px solid #4a7a5a', borderRadius: 6, fontFamily: 'Georgia, serif', fontSize: 12 }} />
              <span>%</span>
            </div>
            <button onClick={applyRetreat} style={{ marginTop: 6, padding: '5px 14px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 6, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>Применить</button>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #5c4522', paddingTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span style={{ color: '#7a6a4a' }}>Строители</span>
            <span style={{ color: '#7a6a4a', fontWeight: 700 }}>не требуются</span>
          </div>
          <input type="range" min={1} max={1} value={1} disabled style={{ width: '100%', accentColor: '#5a4a2a', cursor: 'not-allowed', opacity: 0.5 }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button onClick={onClose} style={{ padding: '10px 40px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 10, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,0.5)' }}>ОК</button>
        </div>
      </div>

      {hint && createPortal(
        <div style={{ position: 'fixed', left: hint.x, top: hint.y, transform: 'translate(-50%, -100%)', zIndex: 999999, background: 'rgba(18,14,10,0.97)', border: '2px solid #c9a227', borderRadius: 8, padding: '8px 12px', color: '#f0e6d2', fontFamily: 'Georgia, serif', fontSize: 12, pointerEvents: 'none', boxShadow: '0 6px 16px rgba(0,0,0,0.9)', minWidth: 180, maxWidth: 320 }}>
          {hint.content}
        </div>,
        document.body
      )}
    </div>
  );
}

export default function App() {
  const [stage, setStage] = useState<'login' | 'world' | 'race' | 'game'>('login');
  const [tileMode, setTileMode] = useState(false);
      const [tilePoints, setTilePoints] = useState<{ x: number; y: number }[]>(() => {
    try {
      const ver = localStorage.getItem('cityWallsCentered_v1');
      if (ver === '1') {
        const raw = localStorage.getItem('tilePoints');
        if (raw) {
          const arr = JSON.parse(raw);
          if (Array.isArray(arr) && arr.length >= 12) return arr;
        }
      }
      const { walls, pts } = buildDefaultWallsAndTile();
      localStorage.setItem('wallObjects', JSON.stringify(walls));
      localStorage.setItem('tilePoints', JSON.stringify(pts));
      localStorage.setItem('cityWallsCentered_v1', '1');
      return pts;
    } catch { return []; }
  });
    const [tilePointCount] = useState(() => {
    try { const v = localStorage.getItem('tilePointCount'); return v ? Number(v) : 26; } catch { return 26; }
  });
  const [draggingTilePoint, setDraggingTilePoint] = useState<{ index: number; offsetX: number; offsetY: number } | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [state, setState] = useState<State | null>(null);
  const [view, setView] = useState<'city' | 'map' | 'army' | 'admin'>('city');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState(0);

  const [territory, setTerritory] = useState<any>(null);
  const [territoryCells, setTerritoryCells] = useState<any[]>([]);
  const [settlements, setSettlements] = useState<any[]>([]);

      const [radialBuilding, setRadialBuilding] = useState<{ type: BuildingKey; level: number; x: number; y: number; buildingId: number } | null>(null);
  const [buildingHover, setBuildingHover] = useState<{ x: number; y: number; bType: BuildingKey; bLevel: number; buildingId: number } | null>(null);
    const [upgradeModal, setUpgradeModal] = useState<{ type: BuildingKey; buildingId: number; level: number } | null>(null);
  const [enterModalType, setEnterModalType] = useState<BuildingKey | null>(null);
  const [enterModalBuildingId, setEnterModalBuildingId] = useState<number | null>(null);
    const [buildProgressBuilding, setBuildProgressBuilding] = useState<{ buildingId: number; bType: BuildingKey; bLevel: number; cell: any } | null>(null);
  const [shelterOpen, setShelterOpen] = useState(false);
  const [buildProgressBuilders, setBuildProgressBuilders] = useState<number>(1);
  const [buildProgressError, setBuildProgressError] = useState<string>('');
  const [buildProgressLoading, setBuildProgressLoading] = useState<boolean>(false);

   const [buildModalTab, setBuildModalTab] = useState<string>('dobyvayushchie');
  const [buildSelected, setBuildSelected] = useState<BuildingKey | null>(null);
  const [modalHex, setModalHex] = useState<{ cell: any; area: 'city' | 'settlement'; index: number } | null>(null);
    const [buildLoading, setBuildLoading] = useState(false);
  const [optimisticBuilds, setOptimisticBuilds] = useState<Record<number, { type: BuildingKey; level: number; endsAt: number; builders: number; needed: number }>>({});
    const [buildHoverKey, setBuildHoverKey] = useState<BuildingKey | null>(null);
  const [buildHoverPos, setBuildHoverPos] = useState<{ left: number; top: number } | null>(null);
    const [buildBuilders, setBuildBuilders] = useState<number>(0);
  const [buildInstant, setBuildInstant] = useState<boolean>(false);

    useEffect(() => {
    if (!buildSelected) { setBuildBuilders(0); return; }
    const info = BUILDING_NAMES[buildSelected];
    const avail = state?.city?.population ?? 0;
    setBuildBuilders(Math.min(avail, info.builders));
  }, [buildSelected, modalHex, state?.city?.population]);

  const refreshInFlightRef = useRef<Promise<void> | null>(null);
  const refreshQueuedRef = useRef(false);
  const refreshAbortRef = useRef<AbortController | null>(null);

  const refreshAll = (): Promise<void> => {
    if (!token) return Promise.resolve();

    if (refreshInFlightRef.current) {
      refreshQueuedRef.current = true;
      return refreshInFlightRef.current;
    }

    const run = (async () => {
      do {
        refreshQueuedRef.current = false;
        const ctrl = new AbortController();
        refreshAbortRef.current = ctrl;

        try {
          const stateRes = await fetch(`${API_URL}/api/state`, {
            headers: { Authorization: `Bearer ${token}` },
            signal: ctrl.signal,
            cache: 'no-store',
          });

          if (stateRes.status === 401 || stateRes.status === 403) {
            localStorage.removeItem('token');
            setToken(null);
            setStage('login');
            return;
          }

                    if (stateRes.ok) {
            const data = await stateRes.json();
            if (typeof data.server_now === 'number') {
              SERVER_CLOCK_OFFSET = data.server_now - Date.now();
            }
            setState(prev => {
              if (!prev) return data;
              if (
                prev.buildings && data.buildings &&
                prev.buildings.length - data.buildings.length >= 3
              ) {
                return prev;
              }
              return JSON.stringify(prev) === JSON.stringify(data) ? prev : data;
            });
            if (data.player && !data.player.race) setStage('race');
          }
        } catch (err: any) {
          if (err?.name === 'AbortError') return;
          console.warn('state fetch error:', err);
        }

        try {
          const terrRes = await fetch(`${API_URL}/api/territory`, {
            headers: { Authorization: `Bearer ${token}` },
            signal: ctrl.signal,
            cache: 'no-store',
          });

          if (terrRes.ok) {
            const data = await terrRes.json();
            if (data.success) {
              setTerritory((prev: any) => (prev && JSON.stringify(prev) === JSON.stringify(data.territory) ? prev : data.territory));
              setTerritoryCells((prev: any[]) => (JSON.stringify(prev) === JSON.stringify(data.cells || []) ? prev : (data.cells || [])));
              setSettlements((prev: any[]) => (JSON.stringify(prev) === JSON.stringify(data.settlements || []) ? prev : (data.settlements || [])));
            }
          }
        } catch (err: any) {
          if (err?.name === 'AbortError') return;
          console.warn('territory fetch error:', err);
        }
      } while (refreshQueuedRef.current);
    })();

    refreshInFlightRef.current = run;
    run.finally(() => {
      if (refreshInFlightRef.current === run) refreshInFlightRef.current = null;
    });
    return run;
  };

  useEffect(() => {
    if (!radialBuilding) return;
    const onDocDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-radial-menu]')) return;
      if (target.closest('[data-building-trigger]')) return;
      setRadialBuilding(null);
    };
    document.addEventListener('pointerdown', onDocDown);
    return () => document.removeEventListener('pointerdown', onDocDown);
  }, [radialBuilding]);

    useEffect(() => {
    if (modalHex) {
      setBuildModalTab('dobyvayushchie');
      setBuildSelected(null);
      setBuildInstant(false);
    }
  }, [modalHex]);

       const [wallObjects, setWallObjects] = useState<WallObj[]>(() => {
    try {
      const raw = localStorage.getItem('wallObjects');
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length >= 12) return arr;
      }
      const { walls, pts } = buildDefaultWallsAndTile();
      localStorage.setItem('wallObjects', JSON.stringify(walls));
      localStorage.setItem('tilePoints', JSON.stringify(pts));
      return walls;
    } catch { return []; }
  });
  useEffect(() => {
    try { localStorage.setItem('wallObjects', JSON.stringify(wallObjects)); } catch {}
  }, [wallObjects]);

  const [gateState, setGateState] = useState<GateState>(() => {
    try { const v = localStorage.getItem('gateState'); return (v === 'closing' || v === 'closed' || v === 'opening') ? v : 'open'; }
    catch { return 'open'; }
  });
  const [gateEndTime, setGateEndTime] = useState<number | null>(() => {
    try { const v = localStorage.getItem('gateEndTime'); return v ? Number(v) : null; }
    catch { return null; }
  });
  const [gateModal, setGateModal] = useState(false);
  const [gateHover, setGateHover] = useState(false);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    try {
      localStorage.setItem('gateState', gateState);
      if (gateEndTime) localStorage.setItem('gateEndTime', String(gateEndTime));
      else localStorage.removeItem('gateEndTime');
    } catch {}
  }, [gateState, gateEndTime]);

    useEffect(() => {
    const tick = () => {
      const t = Date.now() + SERVER_CLOCK_OFFSET;
      setNow(t);
      if ((gateState === 'closing' || gateState === 'opening') && gateEndTime && t >= gateEndTime) {
        setGateState(gateState === 'closing' ? 'closed' : 'open');
        setGateEndTime(null);
      }
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [gateState, gateEndTime]);

  useEffect(() => {
    if ((gateState !== 'closing' && gateState !== 'opening') || !gateEndTime) return;
    const delay = Math.max(0, gateEndTime - Date.now());
    const to = setTimeout(() => {
      setGateState(gateState === 'closing' ? 'closed' : 'open');
      setGateEndTime(null);
    }, delay);
    return () => clearTimeout(to);
  }, [gateState, gateEndTime]);

  const confirmGateAction = () => {
    if (gateState === 'open') {
      setGateState('closing');
      setGateEndTime(Date.now() + 6 * 60 * 60 * 1000);
    } else if (gateState === 'closed') {
      setGateState('opening');
      setGateEndTime(Date.now() + 5 * 60 * 1000);
    }
    setGateModal(false);
  };

      const [thEditorMode, setThEditorMode] = useState(false);
  const [wallEditorMode, setWallEditorMode] = useState(false);
  const [selectedWallId, setSelectedWallId] = useState<number | null>(null);
  const [draggingWall, setDraggingWall] = useState<{ id: number; offsetX: number; offsetY: number } | null>(null);
  const [thX, setThX] = useState(() => { try { const v = localStorage.getItem('thX'); return v ? Number(v) : 0; } catch { return 0; } });
  const [thY, setThY] = useState(() => { try { const v = localStorage.getItem('thY'); return v ? Number(v) : 0; } catch { return 0; } });
  const [thSize, setThSize] = useState(() => { try { const v = localStorage.getItem('thSize'); return v ? Number(v) : 280; } catch { return 280; } });
  const [draggingTh, setDraggingTh] = useState<{ startX: number; startY: number } | null>(null);

    const [viewport, setViewport] = useState({ w: typeof window !== 'undefined' ? window.innerWidth : 1920, h: typeof window !== 'undefined' ? window.innerHeight : 1080 });
  const [wallZoom, setWallZoom] = useState(() => { try { const v = localStorage.getItem('wallZoom'); return v ? Number(v) : 1; } catch { return 1; } });
  const [bgZoom, setBgZoom] = useState(() => { try { const v = localStorage.getItem('bgZoom'); return v ? Number(v) : 1; } catch { return 1; } });
  useEffect(() => { try { localStorage.setItem('wallZoom', String(wallZoom)); } catch {} }, [wallZoom]);
  useEffect(() => { try { localStorage.setItem('bgZoom', String(bgZoom)); } catch {} }, [bgZoom]);
  const [sceneBase, setSceneBase] = useState<{ w: number; h: number } | null>(() => {
    try {
      const raw = localStorage.getItem('citySceneBase');
      if (raw) {
        const p = JSON.parse(raw);
        if (typeof p.w === 'number' && typeof p.h === 'number' && p.w > 200 && p.h > 200) return p;
      }
    } catch {}
    return null;
  });

  useEffect(() => {
    const onR = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onR);
     return () => window.removeEventListener('resize', onR);
}, []);

useEffect(() => {
  if (view !== 'city') return;
  if (sceneBase) return;
  const base = { w: window.innerWidth, h: window.innerHeight };
  if (base.w < 200 || base.h < 200) return;
  try { localStorage.setItem('citySceneBase', JSON.stringify(base)); } catch {}
  setSceneBase(base);
}, [view, sceneBase]);

const sceneW = sceneBase?.w ?? viewport.w;
const sceneH = sceneBase?.h ?? viewport.h;
  const sceneScale = Math.min(viewport.w / Math.max(sceneW, 1), viewport.h / Math.max(sceneH, 1));
  const sceneLeft = (viewport.w - sceneW * sceneScale) / 2;
  const sceneTop = (viewport.h - sceneH * sceneScale) / 2;

  useEffect(() => {
    const flag = 'sceneBaseNormalized_v1';
    try {
      if (localStorage.getItem(flag)) return;
      const raw = localStorage.getItem('citySceneBase');
      if (!raw) return;
      const p = JSON.parse(raw);
      const oldW = Number(p.w), oldH = Number(p.h);
      if (!(oldW > 0 && oldH > 0)) return;
          const NW = 1920, NH = 1080;
      if (Math.abs(oldW - NW) < 1 && Math.abs(oldH - NH) < 1) {
        localStorage.setItem(flag, '1');
        return;
      }
      const sx = NW / oldW, sy = NH / oldH;
      const rawW = localStorage.getItem('wallObjects');
      if (rawW) {
        const arr = JSON.parse(rawW);
        const scaled = arr.map((o: any) => ({ ...o, x: o.x * sx, y: o.y * sy }));
        localStorage.setItem('wallObjects', JSON.stringify(scaled));
        setWallObjects(scaled);
      }
      const rawP = localStorage.getItem('tilePoints');
      if (rawP) {
        const arr = JSON.parse(rawP);
        const scaled = arr.map((p2: any) => ({ x: p2.x * sx, y: p2.y * sy }));
        localStorage.setItem('tilePoints', JSON.stringify(scaled));
        setTilePoints(scaled);
      }
      localStorage.setItem('citySceneBase', JSON.stringify({ w: NW, h: NH }));
      setSceneBase({ w: NW, h: NH });
      localStorage.setItem(flag, '1');
    } catch {}
  }, []);

useEffect(() => {
  try {
    localStorage.setItem('thX', String(thX));
      localStorage.setItem('thY', String(thY));
      localStorage.setItem('thSize', String(thSize));
    } catch {}
  }, [thX, thY, thSize]);

  useEffect(() => {
    if (!draggingTh) return;
    const onMove = (e: MouseEvent) => {
      setThX(e.clientX - draggingTh.startX);
      setThY(e.clientY - draggingTh.startY);
    };
    const onUp = () => setDraggingTh(null);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [draggingTh]);

    useEffect(() => {
    try {
      localStorage.setItem('tilePoints', JSON.stringify(tilePoints));
      localStorage.setItem('tilePointCount', String(tilePointCount));
    } catch {}
  }, [tilePoints, tilePointCount]);

  useEffect(() => {
    try {
      localStorage.setItem('wallObjects', JSON.stringify(wallObjects));
      if (wallObjects.length >= 3) {
        const pts = recomputeTileFromWalls(wallObjects);
        localStorage.setItem('tilePoints', JSON.stringify(pts));
        setTilePoints(pts);
      } else {
        localStorage.setItem('tilePoints', JSON.stringify([]));
        setTilePoints([]);
      }
    } catch {}
  }, [wallObjects]);

  useEffect(() => {
    if (!draggingWall) return;
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX - sceneLeft) / sceneScale - draggingWall.offsetX;
      const y = (e.clientY - sceneTop) / sceneScale - draggingWall.offsetY;
      setWallObjects(prev => prev.map(o => o.id === draggingWall.id ? { ...o, x, y } : o));
    };
    const onUp = () => setDraggingWall(null);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [draggingWall, sceneLeft, sceneTop, sceneScale]);

  useEffect(() => {
    if (!draggingTilePoint) return;
    const onMove = (e: MouseEvent) => {
      setTilePoints(prev => {
        const next = [...prev];
        next[draggingTilePoint.index] = {
          x: e.clientX - draggingTilePoint.offsetX,
          y: e.clientY - draggingTilePoint.offsetY,
        };
        return next;
      });
    };
    const onUp = () => setDraggingTilePoint(null);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [draggingTilePoint]);

  const makePerimeterPoints = (count: number) => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const h = typeof window !== 'undefined' ? window.innerHeight : 800;
    const cx = w / 2, cy = h / 2;
    const rx = w / 2 - 60, ry = h / 2 - 60;
    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count - Math.PI / 2;
      pts.push({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry });
    }
    return pts;
  };

  

  useEffect(() => {
    if (tileMode && tilePoints.length === 0) {
      setTilePoints(makePerimeterPoints(tilePointCount));
    }
  }, [tileMode]);

  const [gridEditorMode, setGridEditorMode] = useState(false);
  const [selectedHexKey, setSelectedHexKey] = useState<string | null>(null);
  const [hoveredHexKey, setHoveredHexKey] = useState<string | null>(null);
  const [defaultHexSize, setDefaultHexSize] = useState(() => {
    try { const v = localStorage.getItem('defaultHexSize'); return v ? Number(v) : 64; } catch { return 64; }
  });
  const [hexEdit, setHexEdit] = useState<Record<string, { x: number; y: number; size: number; rot: number }>>(() => {
    try { const raw = localStorage.getItem('hexGridEdit'); return raw ? JSON.parse(raw) : {}; } catch { return {}; }
  });
  const [draggingHex, setDraggingHex] = useState<{ key: string; offsetX: number; offsetY: number; area: 'city' | 'settlement'; containerId?: string } | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('hexGridEdit', JSON.stringify(hexEdit));
      localStorage.setItem('defaultHexSize', String(defaultHexSize));
    } catch {}
  }, [hexEdit, defaultHexSize]);

    useEffect(() => {
    if (!settlements.length || !territoryCells.length) return;
    setHexEdit(prev => {
      let changed = false;
      const next: Record<string, { x: number; y: number; size: number; rot: number }> = { ...prev };
      const sCellsAll = territoryCells.filter((c: any) => c.cell_type === 'settlement');
      settlements.forEach((s: any, sidx: number) => {
        const sCells = sCellsAll
          .filter((c: any) => c.settlement_id === s.id)
          .sort((a: any, b: any) => a.cell_number - b.cell_number)
          .slice(0, 8);
        sCells.forEach((cell: any, j: number) => {
          const oldKey = `settlement-${s.id}-${cell.id}`;
          const newKey = `settlement-${sidx}-${j}`;
          if (next[oldKey] && !next[newKey]) {
            next[newKey] = next[oldKey];
            delete next[oldKey];
            changed = true;
          }
        });
      });
      return changed ? next : prev;
    });
  }, [settlements, territoryCells]);

  useEffect(() => {
    if (!draggingHex) return;
    const onMove = (e: MouseEvent) => {
      let rect: DOMRect | undefined;
      if (draggingHex.area === 'city') {
        rect = gridRef.current?.getBoundingClientRect();
      } else if (draggingHex.containerId) {
        const el = document.getElementById(draggingHex.containerId);
        rect = el?.getBoundingClientRect();
      }
      if (!rect) return;
      const x = e.clientX - rect.left - draggingHex.offsetX;
      const y = e.clientY - rect.top - draggingHex.offsetY;
      setHexEdit(prev => {
        const cur = prev[draggingHex.key] || { x, y, size: defaultHexSize, rot: 0 };
        return { ...prev, [draggingHex.key]: { ...cur, x, y } };
      });
    };
    const onUp = () => setDraggingHex(null);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [draggingHex, defaultHexSize]);

  const scaleAllHexes = (delta: number) => {
    setDefaultHexSize(s => Math.max(24, Math.min(220, s + delta)));
    setHexEdit(prev => {
      const next: typeof prev = {};
      for (const k in prev) {
        next[k] = { ...prev[k], size: Math.max(24, Math.min(220, prev[k].size + delta)) };
      }
      return next;
    });
  };

  useEffect(() => {
    const saved = localStorage.getItem('token');
    if (saved) { setToken(saved); setStage('world'); }
  }, []);

  useEffect(() => {
    if (stage !== 'game' || !token) return;
    refreshAll();
    const interval = setInterval(refreshAll, 5000);
    return () => {
      clearInterval(interval);
      if (refreshAbortRef.current) refreshAbortRef.current.abort();
    };
  }, [stage, token]);

    useEffect(() => {
    if (typeof window === 'undefined') return;
    if (localStorage.getItem('layoutApplied_v1')) return;
    (async () => {
      try {
        const res = await fetch(`${API_URL}/api/layout`, { cache: 'no-store' });
        const data = await res.json();
        const layout = data?.layout;
        if (!layout || typeof layout !== 'object') return;
        const keys = [
          'citySceneBase', 'sceneBaseNormalized_v1', 'cityWallsCentered_v1',
          'wallObjects', 'tilePoints', 'tilePointCount',
          'thX', 'thY', 'thSize', 'defaultHexSize', 'hexGridEdit',
          'wallZoom', 'bgZoom', 'panelHotspotsEdit_v3',
          'gateState', 'gateEndTime',
        ];
        for (const k of keys) {
          if (typeof layout[k] === 'string') {
            try { localStorage.setItem(k, layout[k]); } catch {}
          }
        }
        try { if (layout.wallObjects) setWallObjects(JSON.parse(layout.wallObjects)); } catch {}
        try { if (layout.tilePoints) setTilePoints(JSON.parse(layout.tilePoints)); } catch {}
        try { if (layout.thX) setThX(Number(layout.thX)); } catch {}
        try { if (layout.thY) setThY(Number(layout.thY)); } catch {}
        try { if (layout.thSize) setThSize(Number(layout.thSize)); } catch {}
        try { if (layout.defaultHexSize) setDefaultHexSize(Number(layout.defaultHexSize)); } catch {}
        try { if (layout.hexGridEdit) setHexEdit(JSON.parse(layout.hexGridEdit)); } catch {}
        try { if (layout.wallZoom) setWallZoom(Number(layout.wallZoom)); } catch {}
        try { if (layout.bgZoom) setBgZoom(Number(layout.bgZoom)); } catch {}
        try {
          if (layout.citySceneBase) {
            const p = JSON.parse(layout.citySceneBase);
            if (p?.w && p?.h) setSceneBase({ w: p.w, h: p.h });
          }
        } catch {}
        try { if (layout.gateState) setGateState(layout.gateState); } catch {}
        try { if (layout.gateEndTime) setGateEndTime(Number(layout.gateEndTime)); } catch {}
        localStorage.setItem('layoutApplied_v1', '1');
      } catch {}
    })();
  }, []);

  const handleLogin = (t: string) => { setToken(t); setStage('world'); };
  const handleRegister = (t: string) => { setToken(t); setStage('world'); };

  const handleWorldSelect = async (_worldId: number, _worldName: string) => {
    if (!token) { setStage('login'); return; }
    try {
      const data = await api('/api/state', 'GET', undefined, token);
      setState(data);
      if (data.player.race) setStage('game'); else setStage('race');
    } catch (err: any) { setError(err.message); setStage('race'); }
  };

  const handleRaceSelect = (_race: RaceKey) => { setStage('game'); };

    const handleUpgrade = async (type: BuildingKey, buildingId?: number, buildersUsed?: number) => {
    if (!token) return;
    setLoading(true); setError('');
    try {
      await api('/api/upgrade', 'POST', { type, buildingId, buildersUsed }, token);
      await refreshAll();
    } catch (err: any) {
      setError(err.message);
      await refreshAll();
    }
    setLoading(false);
  };

    const [demolishConfirm, setDemolishConfirm] = useState<{ type: BuildingKey; buildingId?: number } | null>(null);

  const handleDemolish = async (type: BuildingKey, buildingId?: number) => {
    if (!token) return;
    setDemolishConfirm({ type, buildingId });
  };

  const doDemolish = async () => {
    if (!token || !demolishConfirm) return;
    const { type, buildingId } = demolishConfirm;
    setDemolishConfirm(null);
    setLoading(true); setError('');
    try {
      await api('/api/demolish', 'POST', { type, buildingId }, token);
      setModalHex(null);
      await refreshAll();
    } catch (err: any) {
      setError(err.message);
      setModalHex(null);
      await refreshAll();
    }
    setLoading(false);
  };

      const handleBuild = async (type: BuildingKey, cellId: number, gridX: number, gridY: number, buildersUsed?: number) => {
    if (!token) return;
    setBuildLoading(true); setError('');
    setModalHex(null);

    const info = BUILDING_NAMES[type];
    const need = info.builders;
    const used = buildersUsed ?? need;
    const timeSec = buildInstant ? 0 : Math.max(1, Math.round(info.buildTime * need / Math.max(1, used)));
    const nowMs = Date.now() + SERVER_CLOCK_OFFSET;
    const endsAt = buildInstant ? nowMs : nowMs + timeSec * 1000;

    if (cellId) {
      setOptimisticBuilds(prev => ({
        ...prev,
        [cellId]: { type, level: 1, endsAt, builders: used, needed: need },
      }));
    }

    try {
      await api('/api/build', 'POST', { type, cellId, gridX, gridY, buildersUsed, instant: buildInstant }, token);
      await refreshAll();
      if (cellId) {
        setOptimisticBuilds(prev => {
          const c = { ...prev };
          delete c[cellId];
          return c;
        });
      }
    } catch (err: any) {
      setError(err.message);
      if (cellId) {
        setOptimisticBuilds(prev => {
          const c = { ...prev };
          delete c[cellId];
          return c;
        });
      }
      await refreshAll();
    }
    setBuildLoading(false);
  };

    const handleRecruit = async (unitType: UnitKey) => {
    if (!token) return;
    setError('');
    setLoading(true);
    try {
      await api('/api/recruit', 'POST', { unitType }, token);
      await refreshAll();
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

      const handleSetScientists = async (buildingId: number, scientists: number) => {
    if (!token) return;
    setError('');
    try {
      await api('/api/alchemist/scientists', 'POST', { buildingId, scientists }, token);
      await refreshAll();
    } catch (err: any) { setError(err.message); }
  };

  const handleSetWorkers = async (buildingId: number, workers: number) => {
    if (!token) return;
    setError('');
    try {
      await api('/api/sawmill/workers', 'POST', { buildingId, workers }, token);
      await refreshAll();
    } catch (err: any) { setError(err.message); }
  };

  const handleResearchToggle = async (buildingId: number) => {
    if (!token) return;
    setError('');
    try {
      await api('/api/discovery/toggle', 'POST', { buildingId }, token);
      await refreshAll();
    } catch (err: any) { setError(err.message); }
  };

  const handleResearchSpeed = async (buildingId: number, speed: string) => {
    if (!token) return;
    setError('');
    try {
      await api('/api/discovery/speed', 'POST', { buildingId, speed }, token);
      await refreshAll();
    } catch (err: any) { setError(err.message); }
  };

  const handleResearchUnderground = async (buildingId: number, underground: boolean) => {
    if (!token) return;
    setError('');
    try {
      await api('/api/discovery/underground', 'POST', { buildingId, underground }, token);
      await refreshAll();
    } catch (err: any) { setError(err.message); }
  };


      const handleTrain = async (unitType: UnitKey, count: number, builders: number, buildingId?: number) => {
    if (!token) return;
    setLoading(true); setError('');
    try {
      await api('/api/train', 'POST', { unitType, count, builders, buildingId }, token);
      await refreshAll();
    } catch (err: any) { setError(err.message); }
    setLoading(false);
  };

  

  

  const handleLogout = () => {
    if (refreshAbortRef.current) refreshAbortRef.current.abort();
    refreshInFlightRef.current = null;
    refreshQueuedRef.current = false;
    localStorage.removeItem('token');
    setToken(null);
    setState(null);
    setTerritory(null);
    setTerritoryCells([]);
    setSettlements([]);
    setStage('login');
  };

  if (stage === 'login') return <LoginScreen onLogin={handleLogin} onRegister={handleRegister} />;
  if (stage === 'world') return <WorldSelectScreen onSelect={handleWorldSelect} onLogout={handleLogout} />;
  if (stage === 'race') return <RaceSelectScreen onSelect={handleRaceSelect} onLogout={handleLogout} />;

  if (!state) {
    return (
      <div style={{ position: 'fixed', inset: 0, background: '#120d08', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e8c547', fontFamily: 'Georgia, serif', fontSize: 20 }}>Загрузка...</div>
    );
  }

  const { player, city, buildings, army } = state;
  const isAdmin = player.role === 'admin';
  const settlementCells = territoryCells.filter(c => c.cell_type === 'settlement');
  const cityCells = territoryCells.filter(c => c.cell_type === 'city').sort((a, b) => a.cell_number - b.cell_number);

  const myRegionIndex = territory
    ? Math.floor((territory.origin_x + 4000) / 1000) + Math.floor((territory.origin_y + 3000) / 1000) * 9
    : -1;

   const ownRegion = myRegionIndex >= 0 ? myRegionIndex : 0;

  const storageLimit = city.storage_limit || 0;
  const storageDist = getStorageDist();
  const goldLimit = Math.floor(storageLimit * storageDist[0]);
  const woodLimit = Math.floor(storageLimit * storageDist[1]);
  const stoneLimit = Math.floor(storageLimit * storageDist[2]);
  const foodLimit = Math.floor(storageLimit * storageDist[3]);
  const steelLimit = Math.floor(storageLimit * storageDist[4]);
  const popLimit = city.max_population || 0;
  const resColor = (value: number, limit: number) => (limit > 0 && value >= limit) ? '#ff5a4a' : '#7dff8a';

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', fontFamily: 'Georgia, "Times New Roman", serif', color: '#f0e6d2', background: '#1a1208' }}>

      {view !== 'map' && (
        <div style={{ position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2px 10px', gap: 6, background: 'linear-gradient(180deg, #1a2a4a 0%, #0e1a30 60%, #0a1424 100%)', borderBottom: '2px solid #c9a227', boxShadow: '0 4px 16px rgba(0,0,0,0.6)', height: 24, boxSizing: 'border-box', overflow: 'hidden' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center', flex: 1 }}>
            {[
              { img: iconGold, value: city.gold, limit: goldLimit, label: 'Золото' },
              { img: iconWood, value: city.wood, limit: woodLimit, label: 'Дерево' },
              { img: iconStone, value: city.stone, limit: stoneLimit, label: 'Камень' },
              { img: iconFood, value: city.food, limit: foodLimit, label: 'Еда' },
              { img: iconSteel, value: city.steel || 0, limit: steelLimit, label: 'Сталь' },
            ].map(({ img, value, limit, label }) => (
              <div key={label} title={`${label}: ${Math.floor(value)} / ${limit}`} style={{ display: 'flex', alignItems: 'center', gap: 3, whiteSpace: 'nowrap' }}>
                <img src={img} alt={label} draggable={false} style={{ width: 13, height: 13, objectFit: 'contain', display: 'block' }} />
                <div style={{ fontSize: 10, fontWeight: 700, lineHeight: 1, color: resColor(value, limit), textShadow: '0 1px 2px rgba(0,0,0,0.95)' }}>{Math.floor(value)}</div>
              </div>
            ))}
            <div title={`Население: ${city.population} / ${city.max_population}`} style={{ display: 'flex', alignItems: 'center', gap: 3, whiteSpace: 'nowrap' }}>
              <img src={iconPopulation} alt="Население" draggable={false} style={{ width: 13, height: 13, objectFit: 'contain', display: 'block' }} />
              <div style={{ fontSize: 10, fontWeight: 700, lineHeight: 1, color: resColor(city.population, popLimit), textShadow: '0 1px 2px rgba(0,0,0,0.95)' }}>{city.population}/{city.max_population}</div>
            </div>
          </div>
          <div title={`Кристаллы: ${player.crystals}`} style={{ position: 'absolute', right: 10, display: 'flex', alignItems: 'center', gap: 3, background: 'linear-gradient(180deg, rgba(60,90,140,0.9) 0%, rgba(30,50,90,0.95) 100%)', border: '1px solid #ffe07a', borderRadius: 5, padding: '1px 5px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 0 10px rgba(255,224,122,0.35)', whiteSpace: 'nowrap' }}>
            <img src={iconCrystal} alt="Кристаллы" draggable={false} style={{ width: 12, height: 12, objectFit: 'contain', display: 'block' }} />
            <div style={{ fontSize: 10, fontWeight: 700, lineHeight: 1, color: '#ffffff', textShadow: '0 1px 2px rgba(0,0,0,0.9)' }}>{player.crystals}</div>
          </div>
        </div>
      )}

      {view === 'map' && (
        <div title={`Кристаллы: ${player.crystals}`} style={{ position: 'absolute', top: 12, right: 12, zIndex: 20, display: 'flex', alignItems: 'center', gap: 3, background: 'linear-gradient(180deg, rgba(60,90,140,0.9) 0%, rgba(30,50,90,0.95) 100%)', border: '1px solid #ffe07a', borderRadius: 5, padding: '1px 5px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 0 10px rgba(255,224,122,0.35)', whiteSpace: 'nowrap' }}>
          <img src={iconCrystal} alt="Кристаллы" draggable={false} style={{ width: 12, height: 12, objectFit: 'contain', display: 'block' }} />
          <div style={{ fontSize: 10, fontWeight: 700, lineHeight: 1, color: '#ffffff', textShadow: '0 1px 2px rgba(0,0,0,0.9)' }}>{player.crystals}</div>
        </div>
      )}

      {thEditorMode && view === 'city' && (
        <div style={{ position: 'absolute', top: 30, left: '50%', transform: 'translateX(-50%)', zIndex: 60, background: 'rgba(20,14,8,0.92)', border: '2px solid #ffe07a', borderRadius: 10, padding: '8px 16px', fontSize: 13, color: '#ffe07a', fontFamily: 'Georgia, serif', fontWeight: 700, boxShadow: '0 0 20px rgba(255,224,122,0.5)' }}>
          🏰 Редактор ратуши: тащи её мышкой, меняй размер кнопками
        </div>
      )}

      {gridEditorMode && view === 'city' && (
        <div style={{ position: 'absolute', top: 30, left: '50%', transform: 'translateX(-50%)', zIndex: 60, background: 'rgba(20,14,8,0.92)', border: '2px solid #7ec8e3', borderRadius: 10, padding: '8px 16px', fontSize: 13, color: '#7ec8e3', fontFamily: 'Georgia, serif', fontWeight: 700, boxShadow: '0 0 20px rgba(126,200,227,0.5)' }}>
          ▦ Редактор сетки: тащи гекс мышкой, крути и меняй размер
        </div>
      )}

      {view === 'city' && (
        <div style={{ position: 'fixed', left: sceneLeft + (sceneW * sceneScale * (1 - wallZoom)) / 2, top: sceneTop + (sceneH * sceneScale * (1 - wallZoom)) / 2, width: sceneW, height: sceneH, transform: `scale(${sceneScale * wallZoom})`, transformOrigin: 'top left', zIndex: 3, pointerEvents: 'none' }}>
                                        {wallObjects.map(obj => {
            const isGate = obj.type === 'gate';
            const gateIsOpen = gateState === 'open' || gateState === 'closing';
            const src = getWallImage(obj.type, obj.angle, isGate ? gateIsOpen : !!obj.gateOpen);
            const isSelected = wallEditorMode && selectedWallId === obj.id;
            return (
              <img
                key={obj.id}
                src={src}
                alt={obj.type}
                draggable={false}
                title={isGate ? 'Ворота' : undefined}
                onMouseDown={(e) => {
                  if (!wallEditorMode) return;
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedWallId(obj.id);
                  setDraggingWall({
                    id: obj.id,
                    offsetX: (e.clientX - sceneLeft) / sceneScale - obj.x,
                    offsetY: (e.clientY - sceneTop) / sceneScale - obj.y,
                  });
                }}
                                onClick={() => {
                  if (wallEditorMode) return;
                  if (isGate) setGateModal(true);
                }}
                onMouseEnter={isGate && !wallEditorMode ? () => setGateHover(true) : undefined}
                onMouseLeave={isGate && !wallEditorMode ? () => setGateHover(false) : undefined}
                style={{
                  position: 'absolute',
                  left: obj.x - WALL_SIZE / 2,
                  top: obj.y - WALL_SIZE / 2,
                  width: WALL_SIZE,
                  height: WALL_SIZE,
                  objectFit: 'contain',
                  pointerEvents: wallEditorMode ? 'auto' : (isGate ? 'auto' : 'none'),
                  cursor: wallEditorMode ? (draggingWall?.id === obj.id ? 'grabbing' : 'grab') : (isGate ? 'pointer' : 'default'),
                  outline: isSelected ? '3px solid #7ec8e3' : 'none',
                  outlineOffset: 2,
                  filter: (!wallEditorMode && isGate && gateHover) ? 'brightness(1.25) drop-shadow(0 0 10px rgba(255,224,122,0.9))' : 'none',
                  transition: 'filter 0.15s ease',
                }}
              />
            );
          })}
          {wallObjects.filter(o => o.type === 'gate').map(g => (
            (gateState === 'closing' || gateState === 'opening') && (
              <div key={`gate-timer-${g.id}`} style={{ position: 'absolute', left: g.x, top: g.y - WALL_SIZE / 2 - 12, transform: 'translate(-50%, -50%)', background: 'rgba(20,14,8,0.9)', border: '1px solid #c9a227', borderRadius: 6, padding: '1px 6px', fontSize: 11, fontWeight: 700, color: '#ffe07a', fontFamily: 'Georgia, serif', whiteSpace: 'nowrap', textShadow: '0 1px 2px #000', pointerEvents: 'none' }}>
                {formatTime(Math.max(0, (gateEndTime || 0) - now))}
              </div>
            )
          ))}
        </div>
      )}

            <div style={{ position: 'relative', height: view !== 'map' ? 'calc(100vh - 24px)' : '100vh', display: 'flex' }}>
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>

          {view === 'city' && (() => {
            const COLS = 9, ROWS = 7;
            const CENTER_COLS = [3, 4, 5];
            const CENTER_ROWS = [1, 2, 3, 4];
            const GAP = 6;

            const baseSize = defaultHexSize;
            const grid: { col: number; row: number; x: number; y: number }[] = [];
            for (let row = 0; row < ROWS; row++) {
              for (let col = 0; col < COLS; col++) {
                if (CENTER_COLS.includes(col) && CENTER_ROWS.includes(row)) continue;
                grid.push({ col, row, x: col * (64 + GAP), y: row * (64 + GAP) });
              }
            }
            const gridW = COLS * (64 + GAP) - GAP;
            const gridH = ROWS * (64 + GAP) - GAP;

            const settlementsGroups = settlements.map((s, sidx) => {
              const sCells = settlementCells
                .filter(c => c.settlement_id === s.id)
                .sort((a, b) => a.cell_number - b.cell_number)
                .slice(0, 8);
              return { settlement: s, cells: sCells, index: sidx };
            });

            const cluster8 = [
              { x: 0, y: -1 }, { x: 1, y: -1 },
              { x: -1, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 },
              { x: -1, y: 1 }, { x: 0, y: 1 }, { x: 1, y: 1 },
            ];

            const corners = [
              { left: 20, top: 60 },
              { right: 20, top: 60 },
              { left: 20, bottom: 100 },
              { right: 20, bottom: 100 },
            ];

                                                                        return (
                            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#1a1208' }}>
                            <div
                style={{
                position: 'absolute',
                left: sceneLeft,
                top: sceneTop - 24,
                width: sceneW,
                height: sceneH,
                transform: `scale(${sceneScale})`,
                transformOrigin: 'top left',
                overflow: 'hidden',
                                backgroundImage: `url(${cityBgHuman})`,
                backgroundSize: `${bgZoom * 100}% ${bgZoom * 100}%`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                zIndex: 1,
              }}>
                                                {(() => {
                  const contour = (() => {
  const _cx0 = sceneW / 2;
  const _cy0 = sceneH / 2;
  const _sx = (x: number) => _cx0 + (x - _cx0) * wallZoom;
  const _sy = (y: number) => _cy0 + (y - _cy0) * wallZoom;
  if (wallObjects.length >= 3) {
    const cx = wallObjects.reduce((s, o) => s + o.x, 0) / wallObjects.length;
    const cy = wallObjects.reduce((s, o) => s + o.y, 0) / wallObjects.length;
    return [...wallObjects]
      .sort((a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx))
      .map(o => ({ x: _sx(o.x), y: _sy(o.y) }));
  }
  return tilePoints.map(p => ({ x: _sx(p.x), y: _sy(p.y - 24) }));
})();
                  if (contour.length < 3) return null;
                  const poly = `polygon(${contour.map(p => `${Math.round(p.x)}px ${Math.round(p.y)}px`).join(', ')})`;
                  return (
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 1,
                        pointerEvents: 'none',
                        backgroundImage: `url(${tileFloorImg})`,
                        backgroundRepeat: 'repeat',
                        backgroundSize: '128px 128px',
                        backgroundPosition: 'center',
                        clipPath: poly,
                        WebkitClipPath: poly,
                      }}
                    />
                  );
                })()}
                <div style={{ position: 'absolute', inset: 0, zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div
                    ref={gridRef}
                    style={{ position: 'relative', width: gridW, height: gridH }}
                  >
                    {grid.map((g, i) => {
                      const key = `city-${i}`;
                      const edit = hexEdit[key] || { x: g.x, y: g.y, size: baseSize, rot: 0 };
                                            const cell = cityCells[i];
                      const optB = cell?.id ? optimisticBuilds[cell.id] : undefined;
                      const cityBuilding = cell?.building_id ? buildings.find(b => b.id === cell.building_id) : undefined;
                      const hasBuilding = !!cell?.building_id || !!optB;
                      const bType = (cityBuilding?.type ?? cell?.building_type ?? optB?.type) as BuildingKey | undefined;
                      const bLevel = (cityBuilding?.level ?? cell?.building_level ?? optB?.level ?? 1) as number;
                      const isSelected = selectedHexKey === key;
                      const isHovered = hoveredHexKey === key;

                      return (
                        <div
                          key={key}
                          data-building-trigger={hasBuilding ? 'true' : undefined}
                          
                          style={{
                            position: 'absolute',
                            left: edit.x, top: edit.y,
                            width: edit.size, height: edit.size,
                            transform: `rotate(${edit.rot}deg)`,
                            transformOrigin: 'center center',
                            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                            background: !hasBuilding ? (isHovered && !gridEditorMode ? 'rgba(255,224,122,0.45)' : 'rgba(10,8,4,0.55)') : 'transparent',
                            boxShadow: !hasBuilding
                              ? (isHovered && !gridEditorMode ? 'inset 0 0 0 2px #ffe07a' : 'inset 0 0 0 1px rgba(255,224,122,0.35)')
                              : 'none',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: gridEditorMode ? (isSelected ? 'grabbing' : 'grab') : 'pointer',
                            zIndex: isSelected ? 50 : 1,
                            outline: isSelected ? '3px solid #7ec8e3' : 'none',
                            outlineOffset: 2,
                            overflow: 'visible',
                            transition: 'background 0.15s ease',
                          }}
                                                    onMouseEnter={(e) => {
                            if (gridEditorMode) return;
                            if (hasBuilding && bType && cell?.building_id) {
                              const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                              setBuildingHover({ x: rect.left + rect.width / 2, y: rect.top - 8, bType, bLevel, buildingId: (cityBuilding?.id ?? cell.building_id) });
                            } else if (!hasBuilding) {
                              setHoveredHexKey(key);
                            }
                          }}
                          onMouseLeave={() => {
                            if (hoveredHexKey === key) setHoveredHexKey(null);
                            setBuildingHover(null);
                          }}
                          onMouseDown={(e) => {
                            if (!gridEditorMode) return;
                            e.preventDefault();
                            e.stopPropagation();
                            if (!gridRef.current) return;
                            const rect = gridRef.current.getBoundingClientRect();
                            const cur = hexEdit[key] || { x: g.x, y: g.y, size: baseSize, rot: 0 };
                            setSelectedHexKey(key);
                            setDraggingHex({
                              key,
                              area: 'city',
                              offsetX: e.clientX - rect.left - cur.x,
                              offsetY: e.clientY - rect.top - cur.y,
                            });
                          }}
                          onClick={(e) => {
                            if (gridEditorMode) return;
                            e.stopPropagation();
                            setError('');
                            if (cell?.build_ends_at && new Date(cell.build_ends_at).getTime() > now) {
                              const bId = cityBuilding?.id ?? cell.building_id;
                              if (bId && bType) {
                                setBuildProgressError('');
                                setBuildProgressBuilders(cell.build_builders || 1);
                                setBuildProgressBuilding({ buildingId: bId, bType, bLevel, cell });
                              }
                              return;
                            }
                            if (hasBuilding && bType && cell?.building_id) {
                              const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                              const pos = clampMenuPos(rect.left + rect.width / 2, rect.top + rect.height / 2);
                              setRadialBuilding({ type: bType, level: bLevel, x: pos.x, y: pos.y, buildingId: (cityBuilding?.id ?? cell.building_id) });
                            } else {
                              setRadialBuilding(null);
                              setModalHex({ cell, area: 'city', index: i });
                            }
                          }}
                        >
                          {!hasBuilding && isHovered && !gridEditorMode && (
                            <span style={{ position: 'relative', zIndex: 2, color: '#fff6cc', fontSize: Math.max(9, Math.round(edit.size * 0.14)), fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.95)', fontFamily: 'Georgia, serif', userSelect: 'none', pointerEvents: 'none', textAlign: 'center', lineHeight: 1.1 }}>
                              + Построить
                            </span>
                          )}
                          {hasBuilding && bType && (
                            <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, pointerEvents: 'none' }}>
                              <BuildingVisual type={bType} size={Math.round(edit.size * 0.95)} forHex />
                              <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: Math.max(20, Math.round(edit.size * 0.4)), color: '#fff', fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.95)' }}>
                                {bLevel}
                              </span>
                                                                                                                            {(() => {
                                    const endsAtMs = cell?.build_ends_at ? new Date(cell.build_ends_at).getTime() : (optB ? optB.endsAt : 0);
                                    if (!endsAtMs || endsAtMs <= now) return null;
                                    return (
                                      <div style={{
                                        position: 'absolute',
                                        top: '27%',
                                        left: '50%',
                                        transform: 'translateX(-50%)',
                                        background: 'linear-gradient(180deg, #3a2808, #140c04)',
                                        border: '2px solid #ffd24a',
                                        borderRadius: 6,
                                        padding: '1px 4px',
                                        fontSize: Math.max(8, Math.round(edit.size * 0.16)),
                                        color: '#ffe066',
                                        fontWeight: 800,
                                        fontFamily: 'Georgia, serif',
                                        whiteSpace: 'nowrap',
                                        zIndex: 10,
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.85)',
                                        pointerEvents: 'none',
                                        lineHeight: 1.1,
                                      }}>
                                        ⏳ {formatTime(endsAtMs - now)}
                                      </div>
                                    );
                                  })()}
                            </div>
                          )}
                        </div>
                      );
                    })}

                    <div
                      data-building-trigger="true"
                      onMouseDown={(e) => {
                        if (!thEditorMode) return;
                        e.preventDefault();
                        e.stopPropagation();
                        setDraggingTh({ startX: e.clientX - thX, startY: e.clientY - thY });
                      }}
                     
                      style={{
                        position: 'absolute',
                        left: `calc(50% + ${thX}px)`,
                        top: `calc(50% + ${thY}px)`,
                        transform: 'translate(-50%, -50%)',
                        width: thSize, height: thSize,
                        cursor: thEditorMode ? 'grab' : 'default',
                        zIndex: thEditorMode ? 100 : 15,
                        pointerEvents: thEditorMode ? 'auto' : 'none',
                        outline: 'none',
                        border: 'none',
                        userSelect: 'none',
                      }}
                    >
                      <img src={townhallImg} alt="Ратуша" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none', userSelect: 'none', outline: 'none' }} />
                      <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: Math.max(28, Math.round(thSize * 0.2)), color: '#fff', fontWeight: 700, textShadow: '0 2px 6px rgba(0,0,0,0.95)', pointerEvents: 'none', zIndex: 2 }}>
                        {buildings.find(x => x.type === 'townhall')?.level ?? 1}
                      </span>

                      {!thEditorMode && !gridEditorMode && (
                        <div
                          onClick={(e) => {
                            e.stopPropagation();
                            const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                            const pos = clampMenuPos(rect.left + rect.width / 2, rect.top + rect.height / 2);
                            const th = buildings.find(x => x.type === 'townhall');
                            setRadialBuilding({ type: 'townhall', level: th?.level ?? 1, x: pos.x, y: pos.y, buildingId: th?.id ?? 0 });
                          }}
                          style={{
                            position: 'absolute',
                            left: '50%',
                            top: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '55%',
                            height: '55%',
                            cursor: 'pointer',
                            pointerEvents: 'auto',
                            zIndex: 3,
                          }}
                        />
                      )}
                    </div>
                  </div>
                </div>

                {settlementsGroups.map(({ settlement, cells, index }) => {
                  const corner = corners[index % 4];
                  const innerId = `settlement-inner-${settlement.id}`;
                  return (
                    <div key={settlement.id} style={{ position: 'absolute', ...corner, width: 300, height: 260, zIndex: 20 }}>
                      <div id={innerId} style={{ position: 'relative', width: 300, height: 240 }}>
                        {cells.slice(0, 8).map((cell, j) => {
                                                    const key = `settlement-${index}-${j}`;
                          const p = cluster8[j];
                          const defSize = defaultHexSize;
                          const defX = 150 + p.x * (defSize * 0.88) - defSize / 2;
                          const defY = 120 + p.y * (defSize * 0.9) - defSize / 2;
                          const edit = hexEdit[key] || { x: defX, y: defY, size: defSize, rot: 0 };
                                                    const optB = cell?.id ? optimisticBuilds[cell.id] : undefined;
                          const buildingFromState = cell?.building_id ? buildings.find(b => b.id === cell.building_id) : undefined;
                          const hasBuilding = !!cell?.building_id || !!optB;
                          const bType = (buildingFromState?.type ?? cell?.building_type ?? optB?.type) as BuildingKey | undefined;
                          const bLevel = (buildingFromState?.level ?? cell?.building_level ?? optB?.level ?? 1) as number;
                          const isSelected = selectedHexKey === key;
                          const isHovered = hoveredHexKey === key;

                          return (
                            <div
                              key={cell.id}
                              data-building-trigger={hasBuilding ? 'true' : undefined}
                              
                              style={{
                                position: 'absolute',
                                left: edit.x, top: edit.y,
                                width: edit.size, height: edit.size,
                                transform: `rotate(${edit.rot}deg)`,
                                transformOrigin: 'center center',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: gridEditorMode ? (isSelected ? 'grabbing' : 'grab') : 'pointer',
                                zIndex: isSelected ? 50 : 1,
                                outline: isSelected ? '3px solid #7ec8e3' : 'none',
                                outlineOffset: 2,
                                overflow: 'visible',
                              }}
                                                            onMouseEnter={(e) => {
                                if (gridEditorMode) return;
                                if (hasBuilding && bType && cell?.building_id) {
                                  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                                  setBuildingHover({ x: rect.left + rect.width / 2, y: rect.top - 8, bType, bLevel, buildingId: (buildingFromState?.id ?? cell.building_id) });
                                } else if (!hasBuilding) {
                                  setHoveredHexKey(key);
                                }
                              }}
                              onMouseLeave={() => {
                                if (hoveredHexKey === key) setHoveredHexKey(null);
                                setBuildingHover(null);
                              }}
                              onMouseDown={(e) => {
                                if (!gridEditorMode) return;
                                e.preventDefault();
                                e.stopPropagation();
                                const el = document.getElementById(innerId);
                                if (!el) return;
                                const rect = el.getBoundingClientRect();
                                const cur = hexEdit[key] || { x: defX, y: defY, size: defSize, rot: 0 };
                                setSelectedHexKey(key);
                                setDraggingHex({
                                  key,
                                  area: 'settlement',
                                  containerId: innerId,
                                  offsetX: e.clientX - rect.left - cur.x,
                                  offsetY: e.clientY - rect.top - cur.y,
                                });
                              }}
                              onClick={(e) => {
                                if (gridEditorMode) return;
                                e.stopPropagation();
                                setError('');
                                if (cell?.build_ends_at && new Date(cell.build_ends_at).getTime() > now) {
                                  const bId = buildingFromState?.id ?? cell.building_id;
                                  if (bId && bType) {
                                    setBuildProgressError('');
                                    setBuildProgressBuilders(cell.build_builders || 1);
                                    setBuildProgressBuilding({ buildingId: bId, bType, bLevel, cell });
                                  }
                                  return;
                                }
                                if (hasBuilding && bType && cell?.building_id) {
                                  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                                  const pos = clampMenuPos(rect.left + rect.width / 2, rect.top + rect.height / 2);
                                  setRadialBuilding({ type: bType, level: bLevel, x: pos.x, y: pos.y, buildingId: (buildingFromState?.id ?? cell.building_id) });
                                } else {
                                  setRadialBuilding(null);
                                  setModalHex({ cell, area: 'settlement', index: index * 8 + j });
                                }
                              }}
                            >
                              {!hasBuilding && (
                                <div style={{
                                  position: 'absolute', inset: 0,
                                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                                  background: isHovered && !gridEditorMode ? 'rgba(255,224,122,0.45)' : 'rgba(10,8,4,0.55)',
                                  boxShadow: isHovered && !gridEditorMode ? 'inset 0 0 0 2px #ffe07a' : 'inset 0 0 0 1px rgba(255,224,122,0.35)',
                                  pointerEvents: 'none',
                                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  transition: 'background 0.15s ease',
                                }}>
                                  {isHovered && !gridEditorMode && (
                                    <span style={{ color: '#fff6cc', fontSize: Math.max(9, Math.round(edit.size * 0.14)), fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.95)', fontFamily: 'Georgia, serif', userSelect: 'none', textAlign: 'center', lineHeight: 1.1 }}>
                                      + Построить
                                    </span>
                                  )}
                                </div>
                              )}
                              {hasBuilding && bType && (
                                <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, pointerEvents: 'none' }}>
                                  <BuildingVisual type={bType} size={Math.round(edit.size * 0.95)} forHex />
                                  <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: Math.max(20, Math.round(edit.size * 0.4)), color: '#fff', fontWeight: 700, textShadow: '0 1px 4px rgba(0,0,0,0.95)' }}>
                                    {bLevel}
                                  </span>
                                                                   {(() => {
                                    const endsAtMs = cell?.build_ends_at ? new Date(cell.build_ends_at).getTime() : (optB ? optB.endsAt : 0);
                                    if (!endsAtMs || endsAtMs <= now) return null;
                                    return (
                                      <div style={{
                                        position: 'absolute',
                                        top: -18,
                                        left: '50%',
                                        transform: 'translateX(-50%)',
                                        background: 'linear-gradient(180deg, #3a2808, #140c04)',
                                        border: '2px solid #ffd24a',
                                        borderRadius: 8,
                                        padding: '2px 8px',
                                        fontSize: 13,
                                        color: '#ffe066',
                                        fontWeight: 800,
                                        fontFamily: 'Georgia, serif',
                                        whiteSpace: 'nowrap',
                                        zIndex: 10,
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.85)',
                                        pointerEvents: 'none',
                                        lineHeight: 1.2,
                                      }}>
                                        ⏳ {formatTime(endsAtMs - now)}
                                      </div>
                                    );
                                  })()}
                                </div>
                              )}
                              {hasBuilding && gateState === 'closed' && (
                                <span style={{
                                  position: 'absolute',
                                  top: '2%',
                                  left: '50%',
                                  transform: `translate(-50%, -50%) rotate(${-edit.rot}deg)`,
                                  fontSize: Math.max(12, Math.round(edit.size * 0.3)),
                                  fontWeight: 900,
                                  color: '#ff4a3a',
                                  fontFamily: 'Georgia, serif',
                                  textShadow: '0 2px 4px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.8)',
                                  lineHeight: 1,
                                  pointerEvents: 'none',
                                  zIndex: 5,
                                }}>!</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
              </div>
            );
          })()}

                             {view === 'map' && <WorldMap />}

                  <GraphicBottomPanel
            army={army}
            view={view}
            setView={setView}
            isAdmin={isAdmin}
            onLogout={handleLogout}
            thEditorMode={thEditorMode}
            setThEditorMode={setThEditorMode}
            gridEditorMode={gridEditorMode}
            setGridEditorMode={setGridEditorMode}
                        tileMode={tileMode}
            setTileMode={setTileMode}
            wallEditorMode={wallEditorMode}
            setWallEditorMode={setWallEditorMode}
            now={now}
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
            ownRegion={ownRegion}
            shelterOpen={shelterOpen}
            setShelterOpen={setShelterOpen}
            token={token}
            refreshAll={refreshAll}
          />
          {buildProgressBuilding && (() => {
            const info = BUILDING_NAMES[buildProgressBuilding.bType];
            const cell = buildProgressBuilding.cell;
            const need = cell?.build_needed || 1;
            const oldBuilders = cell?.build_builders || 1;
            const maxPossible = Math.max(1, Math.min(need, oldBuilders + (city.population || 0)));
            const remainMs = cell?.build_ends_at ? new Date(cell.build_ends_at).getTime() - now : 0;
            const applyWorkers = async () => {
              if (!token) return;
              setBuildProgressLoading(true);
              setBuildProgressError('');
              try {
                await api('/api/build-workers', 'POST', {
                  buildingId: buildProgressBuilding.buildingId,
                  builders: buildProgressBuilders,
                }, token);
                await refreshAll();
                setBuildProgressBuilding(null);
              } catch (err: any) {
                setBuildProgressError(err.message || 'Ошибка');
              }
                            setBuildProgressLoading(false);
            };
            const finishBuildingNow = async () => {
              if (!token) return;
              setBuildProgressLoading(true);
              setBuildProgressError('');
              try {
                await api('/api/admin/finish-building', 'POST', { buildingId: buildProgressBuilding.buildingId }, token);
                await refreshAll();
                setBuildProgressBuilding(null);
              } catch (err: any) {
                setBuildProgressError(err.message || 'Ошибка');
              }
              setBuildProgressLoading(false);
            };
            return createPortal(
                  <div
                    onClick={(e) => { e.stopPropagation(); setBuildProgressBuilding(null); }}
                    style={{
                      position: 'fixed', inset: 0, zIndex: 999999,
                      background: 'rgba(0,0,0,0.75)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      padding: 16,
                    }}
                  >
                <div
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    width: 'min(420px, 94vw)',
                    background: 'linear-gradient(180deg, rgba(30,22,14,0.98), rgba(14,10,6,0.99))',
                    border: '2px solid #c9a227',
                    borderRadius: 14,
                    padding: '18px 20px',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.9), 0 0 24px rgba(201,162,39,0.25)',
                    color: '#f0e6d2',
                    fontFamily: 'Georgia, serif',
                    display: 'flex', flexDirection: 'column', gap: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #4a3a26', paddingBottom: 8 }}>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#ffe07a' }}>🏗 Прогресс стройки</div>
                    <button onClick={() => setBuildProgressBuilding(null)} style={{ background: 'transparent', border: 'none', color: '#ffb0a0', fontSize: 18, cursor: 'pointer', lineHeight: 1 }}>✕</button>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.35)', borderRadius: 10, border: '1px solid #6b4f14' }}>
                      <BuildingVisual type={buildProgressBuilding.bType} size={46} />
                    </div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: '#ffe07a' }}>{info?.name || buildProgressBuilding.bType}</div>
                      <div style={{ fontSize: 12, color: '#c8b898' }}>Уровень {buildProgressBuilding.bLevel}</div>
                    </div>
                  </div>

                  <div style={{ background: 'rgba(0,0,0,0.35)', border: '1px solid #4a3a26', borderRadius: 8, padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 13, color: '#c8b898' }}>Осталось времени:</span>
                    <span style={{ fontSize: 16, fontWeight: 700, color: '#7dff8a', fontVariantNumeric: 'tabular-nums' }}>
                      {formatTime(remainMs)}
                    </span>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                      <span style={{ color: '#c8b898' }}>Строители:</span>
                      <span style={{ color: '#ffe07a', fontWeight: 700 }}>
                        {buildProgressBuilders} / {need} (было {oldBuilders})
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={Math.max(1, maxPossible)}
                      value={buildProgressBuilders}
                      onChange={(e) => setBuildProgressBuilders(Number(e.target.value))}
                      style={{ width: '100%', accentColor: '#c9a227', cursor: 'pointer' }}
                    />
                    <div style={{ fontSize: 11, color: '#a89878', marginTop: 4 }}>
                      Свободных жителей: {city.population}. Чем больше строителей, тем быстрее стройка.
                    </div>
                  </div>

                                    {buildProgressError && (
                    <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>
                      {buildProgressError}
                    </div>
                  )}

                  {isAdmin && (
                    <button
                      onClick={finishBuildingNow}
                      disabled={buildProgressLoading}
                      style={{ padding: '10px 0', fontSize: 14, fontWeight: 700, fontFamily: 'Georgia, serif', background: 'linear-gradient(180deg, #ffd24a, #b8860b)', color: '#1a1410', border: '2px solid #c9a227', borderRadius: 8, cursor: buildProgressLoading ? 'wait' : 'pointer' }}
                    >
                      {buildProgressLoading ? '...' : '⚡ Достроить сейчас (админ)'}
                    </button>
                  )}

                  <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                    <button
                      onClick={applyWorkers}
                      disabled={buildProgressLoading}
                      style={{ flex: 1, padding: '10px 0', fontSize: 14, fontWeight: 700, fontFamily: 'Georgia, serif', background: 'linear-gradient(180deg, #8fd18f, #4a7fb8)', color: '#0a1a10', border: '2px solid #7ec8e3', borderRadius: 8, cursor: buildProgressLoading ? 'wait' : 'pointer' }}
                    >
                      {buildProgressLoading ? '...' : 'Применить'}
                    </button>
                                                            <button
                      onClick={() => setBuildProgressBuilding(null)}
                      disabled={buildProgressLoading}
                      style={{ flex: 1, padding: '10px 0', fontSize: 14, fontWeight: 700, fontFamily: 'Georgia, serif', background: 'rgba(60,40,20,0.8)', color: '#e8c547', border: '1px solid #c9a227', borderRadius: 8, cursor: 'pointer' }}
                    >
                      Закрыть
                    </button>
                  </div>
                </div>
              </div>,
              document.body
            );
          })()}

          {demolishConfirm && (() => {
            const info = BUILDING_NAMES[demolishConfirm.type];
            return createPortal(
              <div onClick={() => setDemolishConfirm(null)} style={{ position: 'fixed', inset: 0, zIndex: 999999, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
                <div onClick={(e) => e.stopPropagation()} style={{ width: 'min(420px, 92vw)', background: 'linear-gradient(180deg, rgba(30,22,14,0.98), rgba(14,10,6,0.99))', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 20px', boxShadow: '0 12px 40px rgba(0,0,0,0.9), 0 0 24px rgba(201,162,39,0.25)', color: '#f0e6d2', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column', gap: 14 }}>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #4a3a26', paddingBottom: 8 }}>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#ffb0a0' }}>🗑 Снести здание?</div>
                    <button onClick={() => setDemolishConfirm(null)} style={{ background: 'transparent', border: 'none', color: '#ffb0a0', fontSize: 18, cursor: 'pointer', lineHeight: 1 }}>✕</button>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.35)', borderRadius: 10, border: '1px solid #6b4f14' }}>
                      <BuildingVisual type={demolishConfirm.type} size={46} />
                    </div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: '#ffe07a' }}>{info.name}</div>
                      <div style={{ fontSize: 12, color: '#c8b898' }}>Здание будет снесено</div>
                    </div>
                  </div>

                  <div style={{ fontSize: 13, color: '#ffd0c8', textAlign: 'center', background: 'rgba(184,74,58,0.25)', border: '1px solid #b84a3a', borderRadius: 8, padding: '8px 12px' }}>
                    Это действие нельзя отменить. Здание будет снесено безвозвратно.
                  </div>

                  <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                    <button
                      onClick={doDemolish}
                      disabled={loading}
                      style={{ flex: 1, padding: '10px 0', fontSize: 14, fontWeight: 700, fontFamily: 'Georgia, serif', background: 'linear-gradient(180deg, #e06a5a, #7a2a20)', color: '#fff', border: '2px solid #ffb0a0', borderRadius: 8, cursor: loading ? 'wait' : 'pointer' }}
                    >
                      {loading ? '...' : 'Снести'}
                    </button>
                    <button
                      onClick={() => setDemolishConfirm(null)}
                      disabled={loading}
                      style={{ flex: 1, padding: '10px 0', fontSize: 14, fontWeight: 700, fontFamily: 'Georgia, serif', background: 'rgba(60,40,20,0.8)', color: '#e8c547', border: '1px solid #c9a227', borderRadius: 8, cursor: 'pointer' }}
                    >
                      Отмена
                    </button>
                  </div>

                </div>
              </div>,
              document.body
            );
          })()}

          {view === 'army' && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20, gap: 16, overflowY: 'auto' }}>
              <h2 style={{ fontSize: 24, color: '#e8c547', textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>Армия</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, maxWidth: 800, width: '100%' }}>
                {army.map(a => {
                  const info = UNIT_NAMES[a.unit_type];
                  return (
                    <div key={a.id} style={{ background: 'rgba(30,22,16,0.92)', border: '2px solid #c9a227', borderRadius: 12, padding: 14 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                        <div style={{ fontSize: 28 }}>{info.icon}</div>
                        <div>
                          <div style={{ fontSize: 15, color: '#e8c547', fontWeight: 700 }}>{info.name}</div>
                          <div style={{ fontSize: 12, color: '#a89878' }}>В строю: {a.count}</div>
                        </div>
                      </div>
                      <button onClick={() => handleRecruit(a.unit_type)} disabled={loading} style={{ width: '100%', padding: '8px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer', fontSize: 13 }}>Нанять</button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {view === 'admin' && isAdmin && token && (
            <AdminPanel token={token} onRefresh={refreshAll} />
          )}
        </div>
      </div>

            {/* Старая нижняя панель удалена — используется новая GraphicBottomPanel */}

      {thEditorMode && view === 'city' && (
        <div style={{ position: 'fixed', top: 30, right: 12, zIndex: 60, background: 'rgba(20,14,8,0.92)', border: '2px solid #c9a227', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: '#ffe07a', fontFamily: 'Georgia, serif', minWidth: 170 }}>
          <div style={{ textAlign: 'center', fontWeight: 700, color: '#e8c547', marginBottom: 2 }}>Ратуша</div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setThX(v => v - 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>←</button>
            <button onClick={() => setThY(v => v - 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>↑</button>
            <button onClick={() => setThY(v => v + 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>↓</button>
            <button onClick={() => setThX(v => v + 10)} style={{ width: 32, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>→</button>
          </div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => setThSize(v => Math.max(80, v - 10))} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>－</button>
            <button onClick={() => setThSize(v => Math.min(500, v + 10))} style={{ flex: 1, padding: '4px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer' }}>＋</button>
          </div>
          <button onClick={() => { setThX(0); setThY(0); setThSize(280); }} style={{ padding: '6px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>Сброс</button>
          <div style={{ background: '#0e1a14', borderRadius: 6, padding: 6, fontSize: 10, color: '#a8d8b8', userSelect: 'all', lineHeight: 1.5 }}>
            X = {thX}, Y = {thY}<br />
            SIZE = {thSize}
          </div>
        </div>
      )}

            {wallEditorMode && view === 'city' && (
        <div style={{ position: 'fixed', top: 30, right: 12, zIndex: 60, background: 'rgba(20,14,8,0.92)', border: '2px solid #c9a227', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: '#ffe07a', fontFamily: 'Georgia, serif', minWidth: 200 }}>
          <div style={{ textAlign: 'center', fontWeight: 700, color: '#e8c547', marginBottom: 2 }}>🧱 Редактор стен</div>
          <div style={{ fontSize: 11, color: '#a89878', textAlign: 'center' }}>Тащи мышкой. Клик — выбрать.</div>
          {selectedWallId !== null ? (
            <>
              <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
                <button onClick={() => setWallObjects(prev => prev.map(o => o.id === selectedWallId ? { ...o, angle: o.angle - 15 } : o))} style={{ flex: 1, padding: '6px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', fontWeight: 700, fontSize: 16 }} title="Повернуть влево">↺</button>
                <button onClick={() => setWallObjects(prev => prev.map(o => o.id === selectedWallId ? { ...o, angle: o.angle + 15 } : o))} style={{ flex: 1, padding: '6px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', fontWeight: 700, fontSize: 16 }} title="Повернуть вправо">↻</button>
              </div>
              <button onClick={() => { setWallObjects(prev => prev.filter(o => o.id !== selectedWallId)); setSelectedWallId(null); }} style={{ padding: '6px 0', background: 'rgba(184,74,58,0.5)', color: '#fff', border: '1px solid #b84a3a', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>Удалить выбранный</button>
            </>
          ) : (
            <div style={{ background: '#0e1a14', borderRadius: 6, padding: 6, fontSize: 11, color: '#a8d8b8', textAlign: 'center' }}>Кликни по стене, чтобы выбрать</div>
          )}
          <button onClick={() => {
            const nx = sceneW / 2 + (Math.random() * 100 - 50);
            const ny = sceneH / 2 + (Math.random() * 100 - 50);
            const newId = wallObjects.reduce((m, o) => Math.max(m, o.id), 0) + 1;
            setWallObjects(prev => [...prev, { id: newId, type: 'straight', x: nx, y: ny, angle: 0, gateOpen: false }]);
            setSelectedWallId(newId);
          }} style={{ padding: '6px 0', background: 'linear-gradient(180deg, #8fd18f, #4a7fb8)', color: '#0a1a10', border: '1px solid #7ec8e3', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>+ Добавить стену</button>
          <button onClick={() => { setWallEditorMode(false); setSelectedWallId(null); }} style={{ padding: '6px 0', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>Готово</button>
        </div>
      )}

      {gridEditorMode && view === 'city' && (
        <div style={{ position: 'fixed', top: 30, right: 12, zIndex: 60, background: 'rgba(20,14,8,0.92)', border: '2px solid #7ec8e3', borderRadius: 10, padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: '#7ec8e3', fontFamily: 'Georgia, serif', minWidth: 170 }}>
          <div style={{ textAlign: 'center', fontWeight: 700, color: '#e8c547', marginBottom: 2 }}>Размер всех гексов</div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <button onClick={() => scaleAllHexes(-4)} style={{ flex: 1, padding: '6px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', fontWeight: 700 }}>Все －</button>
            <button onClick={() => scaleAllHexes(4)} style={{ flex: 1, padding: '6px 0', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', fontWeight: 700 }}>Все ＋</button>
          </div>
          <div style={{ background: '#0e1a14', borderRadius: 6, padding: 6, fontSize: 10, color: '#a8d8b8', textAlign: 'center' }}>
            Размер по умолчанию: {defaultHexSize}px
          </div>
          <button onClick={() => { setHexEdit({}); setSelectedHexKey(null); }} style={{ padding: '6px 0', background: 'rgba(184,74,58,0.5)', color: '#fff', border: '1px solid #b84a3a', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>Сбросить все гексы</button>
        </div>
      )}

      {gridEditorMode && selectedHexKey !== null && (() => {
        const edit = hexEdit[selectedHexKey] || { x: 0, y: 0, size: defaultHexSize, rot: 0 };
        return (
          <div style={{ position: 'fixed', bottom: 110, left: '50%', transform: 'translateX(-50%)', zIndex: 200, background: 'rgba(20,14,8,0.95)', border: '2px solid #7ec8e3', borderRadius: 10, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 0 20px rgba(126,200,227,0.5)', fontFamily: 'Georgia, serif', color: '#7ec8e3' }}>
            <span style={{ fontSize: 12, marginRight: 4 }}>Гекс:</span>
            <button onClick={() => setHexEdit(prev => ({ ...prev, [selectedHexKey]: { ...edit, size: Math.max(24, edit.size - 4) } }))} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 16 }} title="Меньше">－</button>
            <button onClick={() => setHexEdit(prev => ({ ...prev, [selectedHexKey]: { ...edit, size: Math.min(220, edit.size + 4) } }))} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 16 }} title="Больше">＋</button>
            <button onClick={() => setHexEdit(prev => ({ ...prev, [selectedHexKey]: { ...edit, rot: edit.rot - 15 } }))} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 18 }} title="Повернуть влево">↺</button>
            <button onClick={() => setHexEdit(prev => ({ ...prev, [selectedHexKey]: { ...edit, rot: edit.rot + 15 } }))} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 18 }} title="Повернуть вправо">↻</button>
            <button onClick={() => { setHexEdit(prev => { const c = { ...prev }; delete c[selectedHexKey]; return c; }); setSelectedHexKey(null); }} style={{ width: 36, height: 36, background: 'rgba(184,74,58,0.5)', color: '#fff', border: '1px solid #b84a3a', borderRadius: 6, cursor: 'pointer', fontSize: 14 }} title="Сбросить гекс">⭮</button>
            <button onClick={() => setSelectedHexKey(null)} style={{ width: 36, height: 36, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 6, cursor: 'pointer', fontSize: 16 }} title="Снять выделение">✕</button>
          </div>
        );
      })()}

      {gateModal && (() => {
        const isCounting = gateState === 'closing' || gateState === 'opening';
        const timeStr = formatTime(Math.max(0, (gateEndTime || 0) - now));
        const title = isCounting ? 'Ворота' : (gateState === 'open' ? 'Закрыть ворота?' : 'Открыть ворота?');
        const text = isCounting
          ? (gateState === 'closing' ? `Ворота закроются через ${timeStr}` : `Ворота откроются через ${timeStr}`)
          : (gateState === 'open'
              ? 'Ворота закроются через 6 часов. Посёлки перестанут работать, рабочие и строители уйдут в город.'
              : 'Ворота откроются через 5 минут.');

        return (
          <div onClick={() => setGateModal(false)} style={{ position: 'fixed', inset: 0, zIndex: 1500, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2a1f14, #14100a)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', maxWidth: 380, width: '90%', textAlign: 'center', boxShadow: '0 12px 40px rgba(0,0,0,0.85)' }}>
              <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 10 }}>{title}</h3>
              <p style={{ color: '#d8c8a8', fontSize: 13, lineHeight: 1.5, marginBottom: 16 }}>{text}</p>
              {!isCounting && (
                <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                  <button onClick={confirmGateAction} style={{ padding: '8px 18px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', fontWeight: 700, cursor: 'pointer' }}>Подтвердить</button>
                  <button onClick={() => setGateModal(false)} style={{ padding: '8px 18px', background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 8, fontFamily: 'Georgia, serif', cursor: 'pointer' }}>Отмена</button>
                </div>
              )}
              {isCounting && (
                <button onClick={() => setGateModal(false)} style={{ padding: '8px 18px', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', cursor: 'pointer' }}>Закрыть</button>
              )}
            </div>
          </div>
        );
      })()}

            {buildingHover && !radialBuilding && !modalHex && !enterModalType && (() => {
        const info = BUILDING_NAMES[buildingHover.bType];
        const tr = state?.training || [];
        const inQueue = tr.filter(q => q.building_id === buildingHover.buildingId).reduce((s, q) => s + q.count, 0);
        const bld = buildings.find(b => b.id === buildingHover.buildingId);
        const prepared = bld?.trained_count || 0;
        const limit = buildingHover.bLevel;
        
                      const isMarket = buildingHover.bType === 'market';
                      const isMerchant = buildingHover.bType === 'merchant_school';
        const isScoutHouse = buildingHover.bType === 'scout_house';
        const isReflectionChamber = buildingHover.bType === 'reflection_chamber';
        const isVisionSanctuary = buildingHover.bType === 'vision_sanctuary';
        const isWatchYard = buildingHover.bType === 'watch_yard';
        const isDiscoveryAcademy = buildingHover.bType === 'discovery_academy';
        const isConstructionAcademy = buildingHover.bType === 'construction_academy';
        const isDungeon = buildingHover.bType === 'dungeon';
        const isTavern = buildingHover.bType === 'tavern';
        const isMonastery = buildingHover.bType === 'monastery';
        const isArcherBarracks = buildingHover.bType === 'archer_barracks';
        const isSkyAcademy = buildingHover.bType === 'sky_academy';
        const isServantsAcademy = buildingHover.bType === 'servants';
        const isSwordAcademy = buildingHover.bType === 'sword_academy';
        const isCavalryBarracks = buildingHover.bType === 'cavalry_barracks';
        const isHouse = buildingHover.bType === 'house';
        const isAlchemist = buildingHover.bType === 'alchemist';
        const alchSci = bld?.scientists || 0;
        const isWarehouse = buildingHover.bType === 'warehouse';
        const isVault = buildingHover.bType === 'vault';
        const isTemple = buildingHover.bType === 'temple';
        const isSawmill = buildingHover.bType === 'sawmill';
        const isQuarry = buildingHover.bType === 'quarry';
        const isGoldmine = buildingHover.bType === 'goldmine';
        const isFarm = buildingHover.bType === 'farm';
        const isSteelmine = buildingHover.bType === 'steelmine';
        const isFortification = buildingHover.bType === 'fortification';
        const isTower = buildingHover.bType === 'tower';
        const isMagicBastion = buildingHover.bType === 'magic_bastion';
        const whCaps = [20000, 40000, 60000, 80000, 120000, 200000, 300000];
        const whCap = whCaps[Math.max(0, Math.min(6, buildingHover.bLevel - 1))];
        const houseSlots = 50 * buildingHover.bLevel + 50;
        const houseGrowth = buildingHover.bLevel + 1;
        const houseOver = (city.max_population || 0) > 0 && city.population >= city.max_population;
        return createPortal(
          <div style={{ position: 'fixed', left: buildingHover.x, top: buildingHover.y, transform: 'translate(-50%, -100%)', zIndex: 999999, background: 'rgba(18,14,10,0.97)', border: '2px solid #c9a227', borderRadius: 8, padding: '8px 12px', color: '#f0e6d2', fontFamily: 'Georgia, serif', fontSize: 12, pointerEvents: 'none', boxShadow: '0 6px 16px rgba(0,0,0,0.9)', minWidth: 160 }}>
            <div style={{ fontWeight: 700, color: '#ffe07a', fontSize: 13, marginBottom: 4 }}>
              {info.name} · {buildingHover.bLevel} ур.
            </div>
            {isMarket ? (() => {
              const caps = [3000, 6000, 12000, 24000, 48000, 72000, 144000];
              const cap = caps[Math.max(0, Math.min(6, buildingHover.bLevel - 1))];
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Выставлено на продажу: ничего</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11 }}>Вместимость: 0/{cap}</div>
                </>
              );
            })() : isMerchant ? (
              <>
                <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Тренирует: Купец</div>
                <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Заказано: {inQueue > 0 ? inQueue : 'ничего'}</div>
                <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Подготовлено: {prepared}/{limit}</div>
                <div style={{ color: '#d8c8a8', fontSize: 11 }}>Свободно: {prepared}/{limit}</div>
              </>
            ) : isServantsAcademy ? (() => {
              const srvQueue = tr.filter(q => q.building_id === buildingHover.buildingId && q.unit_type === 'servants');
              const inQ = srvQueue.reduce((s, q) => s + q.count, 0);
              const endMs = srvQueue.length > 0 ? Math.max(...srvQueue.map(q => new Date(q.ends_at).getTime())) : 0;
              const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
              let endStr = '';
              if (endMs > 0) {
                const d = new Date(endMs);
                const day = String(d.getDate()).padStart(2, '0');
                const mon = months[d.getMonth()];
                const yr = d.getFullYear();
                const hrs = String(d.getHours()).padStart(2, '0');
                const min = String(d.getMinutes()).padStart(2, '0');
                endStr = `${day} ${mon} ${yr} ${hrs}:${min}`;
              }
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Тренирует: Служитель</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Заказано: {inQ > 0 ? inQ : 'ничего'}</div>
                  {endMs > 0 && (
                    <div style={{ color: '#d8c8a8', fontSize: 11 }}>Завершение: {endStr}</div>
                  )}
                </>
              );
            })() : isSwordAcademy ? (() => {

              const warQueue = tr.filter(q => q.building_id === buildingHover.buildingId && q.unit_type === 'warrior');
              const inQ = warQueue.reduce((s, q) => s + q.count, 0);
              const endMs = warQueue.length > 0 ? Math.max(...warQueue.map(q => new Date(q.ends_at).getTime())) : 0;
              const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
              let endStr = '';
              if (endMs > 0) {
                const d = new Date(endMs);
                const day = String(d.getDate()).padStart(2, '0');
                const mon = months[d.getMonth()];
                const yr = d.getFullYear();
                const hrs = String(d.getHours()).padStart(2, '0');
                const min = String(d.getMinutes()).padStart(2, '0');
                endStr = `${day} ${mon} ${yr} ${hrs}:${min}`;
              }
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Тренирует: Воин</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Заказано: {inQ > 0 ? inQ : 'ничего'}</div>
                  {endMs > 0 && (
                    <div style={{ color: '#d8c8a8', fontSize: 11 }}>Завершение: {endStr}</div>
                  )}
                </>
              );
            })() : isCavalryBarracks ? (() => {
              const cavQueue = tr.filter(q => q.building_id === buildingHover.buildingId && q.unit_type === 'cavalry');
              const inQ = cavQueue.reduce((s, q) => s + q.count, 0);
              const endMs = cavQueue.length > 0 ? Math.max(...cavQueue.map(q => new Date(q.ends_at).getTime())) : 0;
              const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
              let endStr = '';
              if (endMs > 0) {
                const d = new Date(endMs);
                const day = String(d.getDate()).padStart(2, '0');
                const mon = months[d.getMonth()];
                const yr = d.getFullYear();
                const hrs = String(d.getHours()).padStart(2, '0');
                const min = String(d.getMinutes()).padStart(2, '0');
                endStr = `${day} ${mon} ${yr} ${hrs}:${min}`;
              }
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Тренирует: Всадник</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Заказано: {inQ > 0 ? inQ : 'ничего'}</div>
                  {endMs > 0 && (
                    <div style={{ color: '#d8c8a8', fontSize: 11 }}>Завершение: {endStr}</div>
                  )}
                </>
              );
            })() : isSkyAcademy ? (() => {
              const skyQueue = tr.filter(q => q.building_id === buildingHover.buildingId && q.unit_type === 'sky');
              const inQ = skyQueue.reduce((s, q) => s + q.count, 0);
              const endMs = skyQueue.length > 0 ? Math.max(...skyQueue.map(q => new Date(q.ends_at).getTime())) : 0;
              const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
              let endStr = '';
              if (endMs > 0) {
                const d = new Date(endMs);
                const day = String(d.getDate()).padStart(2, '0');
                const mon = months[d.getMonth()];
                const yr = d.getFullYear();
                const hrs = String(d.getHours()).padStart(2, '0');
                const min = String(d.getMinutes()).padStart(2, '0');
                endStr = `${day} ${mon} ${yr} ${hrs}:${min}`;
              }
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Тренирует: Летающий</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Заказано: {inQ > 0 ? inQ : 'ничего'}</div>
                  {endMs > 0 && (
                    <div style={{ color: '#d8c8a8', fontSize: 11 }}>Завершение: {endStr}</div>
                  )}
                </>
              );
            })() : isArcherBarracks ? (() => {
              const archerQueue = tr.filter(q => q.building_id === buildingHover.buildingId && q.unit_type === 'archer');
              const inQ = archerQueue.reduce((s, q) => s + q.count, 0);
              const archerEndMs = archerQueue.length > 0 ? Math.max(...archerQueue.map(q => new Date(q.ends_at).getTime())) : 0;
              const archerMonths = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
              let archerEndStr = '';
              if (archerEndMs > 0) {
                const d = new Date(archerEndMs);
                const day = String(d.getDate()).padStart(2, '0');
                const mon = archerMonths[d.getMonth()];
                const hrs = String(d.getHours()).padStart(2, '0');
                const min = String(d.getMinutes()).padStart(2, '0');
                archerEndStr = `${day} ${mon} ${hrs}:${min}`;
              }
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Тренирует: Стрелок</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Заказано: {inQ > 0 ? inQ : 'ничего'}</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11 }}>Завершение: {archerEndStr}</div>
                </>
              );
            })() : isMonastery ? (() => {
              const monkQueue = tr.filter(q => q.building_id === buildingHover.buildingId && q.unit_type === 'monk');
              const inQ = monkQueue.reduce((s, q) => s + q.count, 0);
              const endMs = monkQueue.length > 0 ? Math.max(...monkQueue.map(q => new Date(q.ends_at).getTime())) : 0;
              const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
              let endStr = '';
              if (endMs > 0) {
                const d = new Date(endMs);
                endStr = `${String(d.getDate()).padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
              }
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Тренирует: Монах</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Заказано: {inQ > 0 ? inQ : 'ничего'}</div>
                  {endMs > 0 && (
                    <div style={{ color: '#d8c8a8', fontSize: 11 }}>Завершение: {endStr}</div>
                  )}
                </>
              );
            })() : isTavern ? (() => {
              return (
                <div style={{ color: '#d8c8a8', fontSize: 11 }}>Позволяет нанимать героев</div>
              );
            })() : isDungeon ? (() => {
              const dlvl = buildingHover.bLevel;
              const mult = DUNGEON_CAPTURE_MULT[Math.max(0, Math.min(6, dlvl - 1))] || 1;
              const prisoners = (bld as any)?.dungeon_prisoners || [];
              const pCount = Array.isArray(prisoners) ? prisoners.length : 0;
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>
                    Вмещает героев: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{pCount}/{dlvl}</span>
                  </div>
                  <div style={{ color: '#d8c8a8', fontSize: 11 }}>
                    Шанс захвата героя: % от потерь противника <span style={{ color: '#ffe07a', fontWeight: 700 }}>x{mult}</span>
                  </div>
                </>
              );
            })() : isConstructionAcademy ? (() => {
              const prepared = bld?.trained_count || 0;
              const builderQueue = tr.filter(q => q.building_id === buildingHover.buildingId && q.unit_type === 'builder').reduce((s, q) => s + q.count, 0);
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Тренирует: Застройщик</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Заказано: {builderQueue > 0 ? builderQueue : 'ничего'}</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Подготовлено: {prepared}/1</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11 }}>Свободно: {prepared}/1</div>
                </>
              );
            })() : isDiscoveryAcademy ? (() => {
              const lim = buildingHover.bLevel;
              const prepared = bld?.trained_count || 0;
              const resQueue = tr.filter(q => q.building_id === buildingHover.buildingId && q.unit_type === 'researcher').reduce((s, q) => s + q.count, 0);
              const active = !!(bld as any)?.research_active;
              const free = active ? 0 : prepared;
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Тренирует: Исследователь</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Заказано: {resQueue > 0 ? resQueue : 'ничего'}</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Подготовлено: {prepared}/{lim}</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11 }}>Свободно: {free}/{prepared}</div>
                </>
              );
            })() : isWatchYard ? (() => {
              const limits = [10, 15, 20, 25, 30, 40, 50];
              const lim = limits[Math.max(0, Math.min(6, buildingHover.bLevel - 1))];
              const prepared = bld?.trained_count || 0;
              const watchQueue = tr.filter(q => q.building_id === buildingHover.buildingId && q.unit_type === 'watchman').reduce((s, q) => s + q.count, 0);
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Тренирует: Дозорный</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Заказано: {watchQueue > 0 ? watchQueue : 'ничего'}</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Подготовлено: {prepared}/{lim}</div>
                </>
              );
            })() : isReflectionChamber ? (() => {
              const limits = [4, 6, 8, 10, 12, 14, 16];
              const lim = limits[Math.max(0, Math.min(6, buildingHover.bLevel - 1))];
              const prepared = bld?.trained_count || 0;
              const reflQueue = tr.filter(q => q.building_id === buildingHover.buildingId && q.unit_type === 'reflector').reduce((s, q) => s + q.count, 0);
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Тренирует: Отражатель</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Заказано: {reflQueue > 0 ? reflQueue : 'ничего'}</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11 }}>Подготовлено: {prepared}/{lim}</div>
                </>
              );
            })() : isVisionSanctuary ? (() => {
              const limits = [4, 6, 8, 10, 12, 14, 16];
              const lim = limits[Math.max(0, Math.min(6, buildingHover.bLevel - 1))];
              const prepared = bld?.trained_count || 0;
              const seerQueue = tr.filter(q => q.building_id === buildingHover.buildingId && q.unit_type === 'seer').reduce((sum, q) => sum + q.count, 0);
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Тренирует: Провидец</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Заказано: {seerQueue > 0 ? seerQueue : 'ничего'}</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11 }}>Подготовлено: {prepared}/{lim}</div>
                </>
              );
            })() : isScoutHouse ? (
              <>
                <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Тренирует: Разведчик</div>
                <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Заказано: {inQueue > 0 ? inQueue : 'ничего'}</div>
                <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Подготовлено: {prepared}/{[10,15,20,25,30,40,50][Math.max(0, Math.min(6, buildingHover.bLevel - 1))]}</div>
              </>
            ) : isHouse ? (
              <>
                <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Жилых мест: {houseSlots}</div>
                <div style={{ color: houseOver ? '#ff5a4a' : '#d8c8a8', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
                  Прирост:
                  <img src={iconPopulation} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} />
                  <span style={{ color: houseOver ? '#ff5a4a' : '#7dff8a', fontWeight: 700 }}>
                    {houseOver ? 0 : houseGrowth}/час
                  </span>
                </div>
                {houseOver && (
                  <div style={{ color: '#ffb0a0', fontSize: 10, marginTop: 2 }}>Жилища переполнены</div>
                )}
              </>
                        ) : isVault ? (() => {
              const caps = [10, 20, 35, 50, 70, 90, 150];
              const cap = caps[Math.max(0, Math.min(6, buildingHover.bLevel - 1))];
              return (
                <div style={{ color: '#d8c8a8', fontSize: 11 }}>Магических предметов: 0/{cap}</div>
              );
            })() : isWarehouse ? (
              <div style={{ color: '#d8c8a8', fontSize: 11 }}>Вмещает ресурсы: {whCap}</div>
            ) : isSawmill ? (() => {
              const sw = (bld as any)?.workers || 0;
              const maxSW = 10 * buildingHover.bLevel;
              const baseSW = 15 + 3 * (buildingHover.bLevel - 1);
              const storageLimit = city.storage_limit || 0;
              const woodOver = storageLimit > 0 && city.wood >= storageLimit;
              const incSW = woodOver ? 0 : (maxSW > 0 && sw > 0 ? Math.floor(baseSW * (sw / maxSW)) : 0);
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2, display: 'flex', alignItems: 'center', gap: 4 }}>Добывает:<img src={iconWood} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} /><span title={woodOver ? 'Склады переполнены' : undefined} style={{ color: woodOver ? '#ff5a4a' : '#7dff8a', fontWeight: 700 }}>{incSW}/час</span></div>
                  {woodOver && (
                    <div style={{ color: '#ffb0a0', fontSize: 10, marginBottom: 2 }}>Склады переполнены</div>
                  )}
                  <div style={{ color: '#d8c8a8', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}><img src={iconPopulation} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} /><span style={{ color: '#7dff8a', fontWeight: 700 }}>{sw}/{maxSW}</span></div>
                </>
              );
            })() : isMagicBastion ? (() => {
              const bLvl = buildingHover.bLevel;
              const pct = MAGIC_BASTION_PCT[Math.max(0, Math.min(6, bLvl - 1))];
              const garrisonAttack = (army || []).reduce((sum, a) => {
                const st = UNIT_STATS[a.unit_type as UnitKey];
                const inCity = Math.max(0, (a.count || 0) - (a.shelter_count || 0));
                return sum + (st ? st.attack * inCity : 0);
              }, 0);
              const atk = Math.floor(garrisonAttack * pct / 100);
              return (
                <div title={`Уровень ${bLvl} ⚔ ${atk} (${pct}%)`} style={{ color: '#d8c8a8', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4, cursor: 'help' }}>
                  <img src={icoAttack} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} />
                  <span style={{ color: '#ffe07a', fontWeight: 700 }}>{atk}</span>
                </div>
              );
            })() : isTower ? (() => {

              const mins = [600, 1100, 2000, 3200, 4800, 7000, 10000];
              const maxs = [700, 1200, 2500, 3900, 5800, 8500, 12000];
              const tIdx = Math.max(0, Math.min(6, buildingHover.bLevel - 1));
              return (
                <div style={{ color: '#d8c8a8', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <img src={icoAttack} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} />
                  <span style={{ color: '#ffe07a', fontWeight: 700 }}>{mins[tIdx]} - {maxs[tIdx]}</span>
                </div>
              );
            })() : isFortification ? (() => {
              const flvl = buildingHover.bLevel;
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>
                    Потери противника: <span style={{ color: '#ffe07a', fontWeight: 700 }}>{30 * flvl} войск</span>
                  </div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
                    Защита гарнизона:
                    <img src={icoDefense} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} />
                    <span style={{ color: '#ffe07a', fontWeight: 700 }}>+{1 + flvl}</span>
                  </div>
                </>
              );
            })() : isSteelmine ? (() => {
              const sw = (bld as any)?.workers || 0;
              const maxSW = 10 * buildingHover.bLevel;
              const baseSW = 6 + 5 * (buildingHover.bLevel - 1);
              const storageLimit = city.storage_limit || 0;
              const steelLimit = Math.floor(storageLimit * 0.3);
              const steelOver = steelLimit > 0 && (city.steel || 0) >= steelLimit;
              const incSW = steelOver ? 0 : (maxSW > 0 && sw > 0 ? Math.floor(baseSW * (sw / maxSW)) : 0);
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                    Добывает:
                    <img src={iconSteel} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} />
                    <span title={steelOver ? 'Склады переполнены' : undefined} style={{ color: steelOver ? '#ff5a4a' : '#7dff8a', fontWeight: 700 }}>{incSW}/час</span>
                  </div>
                  {steelOver && (
                    <div style={{ color: '#ffb0a0', fontSize: 10, marginBottom: 2 }}>Склады переполнены</div>
                  )}
                  <div style={{ color: '#d8c8a8', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <img src={iconPopulation} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} />
                    <span style={{ color: '#7dff8a', fontWeight: 700 }}>{sw}/{maxSW}</span>
                  </div>
                </>
              );
            })() : isFarm ? (() => {
              const sw = (bld as any)?.workers || 0;
              const maxSW = 10 * buildingHover.bLevel;
              const baseSW = 15 + 5 * (buildingHover.bLevel - 1);
              const storageLimit = city.storage_limit || 0;
              const foodLimit = Math.floor(storageLimit * 0.3);
              const foodOver = foodLimit > 0 && city.food >= foodLimit;
              const incSW = foodOver ? 0 : (maxSW > 0 && sw > 0 ? Math.floor(baseSW * (sw / maxSW)) : 0);
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                    Добывает:
                    <img src={iconFood} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} />
                    <span title={foodOver ? 'Склады переполнены' : undefined} style={{ color: foodOver ? '#ff5a4a' : '#7dff8a', fontWeight: 700 }}>{incSW}/час</span>
                  </div>
                  {foodOver && (
                    <div style={{ color: '#ffb0a0', fontSize: 10, marginBottom: 2 }}>Склады переполнены</div>
                  )}
                  <div style={{ color: '#d8c8a8', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <img src={iconPopulation} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} />
                    <span style={{ color: '#7dff8a', fontWeight: 700 }}>{sw}/{maxSW}</span>
                  </div>
                </>
              );
            })() : isGoldmine ? (() => {
              const sw = (bld as any)?.workers || 0;
              const maxSW = 10 * buildingHover.bLevel;
              const baseSW = 45 + 9 * (buildingHover.bLevel - 1);
              const storageLimit = city.storage_limit || 0;
              const goldOver = storageLimit > 0 && city.gold >= storageLimit;
              const incSW = goldOver ? 0 : (maxSW > 0 && sw > 0 ? Math.floor(baseSW * (sw / maxSW)) : 0);
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                    Добывает:
                    <img src={iconGold} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} />
                    <span title={goldOver ? 'Склады переполнены' : undefined} style={{ color: goldOver ? '#ff5a4a' : '#7dff8a', fontWeight: 700 }}>{incSW}/час</span>
                  </div>
                  {goldOver && <div style={{ color: '#ffb0a0', fontSize: 10, marginBottom: 2 }}>Склады переполнены</div>}
                  <div style={{ color: '#d8c8a8', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <img src={iconPopulation} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} />
                    <span style={{ color: '#7dff8a', fontWeight: 700 }}>{sw}/{maxSW}</span>
                  </div>
                </>
              );
            })() : isQuarry ? (() => {

              const sw = (bld as any)?.workers || 0;
              const maxSW = 10 * buildingHover.bLevel;
              const baseSW = 15 + 3 * (buildingHover.bLevel - 1);
              const storageLimit = city.storage_limit || 0;
              const stoneOver = storageLimit > 0 && city.stone >= storageLimit;
              const incSW = stoneOver ? 0 : (maxSW > 0 && sw > 0 ? Math.floor(baseSW * (sw / maxSW)) : 0);
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                    Добывает:
                    <img src={iconStone} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} />
                    <span title={stoneOver ? 'Склады переполнены' : undefined} style={{ color: stoneOver ? '#ff5a4a' : '#7dff8a', fontWeight: 700 }}>{incSW}/час</span>
                  </div>
                  {stoneOver && (
                    <div style={{ color: '#ffb0a0', fontSize: 10, marginBottom: 2 }}>Склады переполнены</div>
                  )}
                  <div style={{ color: '#d8c8a8', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <img src={iconPopulation} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} />
                    <span style={{ color: '#7dff8a', fontWeight: 700 }}>{sw}/{maxSW}</span>
                  </div>
                </>
              );
            })() : isTemple ? (() => {
              const templeFallen = army.reduce((s, a) => s + (a.fallen_count || 0), 0);
              const ru: Record<string, number> = (bld as any)?.resurrect_units || {};
              const templeQueued = Object.values(ru).reduce((s, n) => s + Number(n || 0), 0);
              const resEnds = (bld as any)?.resurrect_ends_at ? new Date((bld as any).resurrect_ends_at).getTime() : 0;
              const resActive = !!(resEnds && resEnds > now);
              const pct = TEMPLE_RESURRECT_PCT[Math.max(0, Math.min(6, buildingHover.bLevel - 1))];
              const endStr = resActive ? (() => {
                const d = new Date(resEnds);
                return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
              })() : '';
              return (
                <>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Воскрешение защитников: {pct}%</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Находится в воскресителе: {templeFallen}</div>
                  <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2 }}>Заказано: {templeQueued > 0 ? templeQueued : 'ничего'}</div>
                  {resActive && (
                    <div style={{ color: '#d8c8a8', fontSize: 11 }}>Завершение: {endStr}</div>
                  )}
                </>
              );
            })() : isAlchemist ? (
              <>
                <div style={{ color: '#d8c8a8', fontSize: 11, marginBottom: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                  Изучается:
                  <img src={icoMonk} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} />
                  <span style={{ color: '#7dff8a', fontWeight: 700 }}>{Math.floor(alchSci / 3)}/час</span>
                </div>
                <div style={{ color: '#d8c8a8', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <img src={iconPopulation} alt="" draggable={false} style={{ width: 14, height: 14, objectFit: 'contain' }} />
                  <span style={{ color: '#7dff8a', fontWeight: 700 }}>{alchSci}/{15 * buildingHover.bLevel}</span>
                </div>
              </>
            ) : (
              <div style={{ color: '#a89878', fontSize: 11 }}>{info.desc}</div>
            )}
          </div>,
          document.body
        );
      })()}

      {radialBuilding && (
        <BuildingRadialMenu
          type={radialBuilding.type}
          level={radialBuilding.level}
          x={radialBuilding.x}
          y={radialBuilding.y}
          onEnter={() => {
            setEnterModalType(radialBuilding.type);
            setEnterModalBuildingId(radialBuilding.buildingId);
            setRadialBuilding(null);
          }}
                    onUpgrade={() => {
            setUpgradeModal({ type: radialBuilding.type, buildingId: radialBuilding.buildingId, level: radialBuilding.level });
            setRadialBuilding(null);
          }}
          onDemolish={() => {
            handleDemolish(radialBuilding.type, radialBuilding.buildingId);
            setRadialBuilding(null);
          }}
          onClose={() => setRadialBuilding(null)}
        />
      )}

                 {modalHex && (() => {
        const tabData = BUILD_TABS.find(t => t.key === buildModalTab) || BUILD_TABS[0];
        const selectedInfo = buildSelected ? BUILDING_NAMES[buildSelected] : null;

        const fmt = (sec: number) => {
          const s = Math.max(0, Math.round(sec));
          const h = Math.floor(s / 3600);
          const m = Math.floor((s % 3600) / 60);
          const ss = s % 60;
          if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
          return `${m}:${String(ss).padStart(2, '0')}`;
        };

        const availPop = state?.city?.population ?? 0;
        const needBuilders = selectedInfo?.builders ?? 0;
        const buildersUsed = Math.min(buildBuilders, needBuilders);
        const baseTime = selectedInfo?.buildTime ?? 0;
        const actualTime = baseTime > 0 && buildersUsed > 0 ? Math.round(baseTime * needBuilders / buildersUsed) : baseTime;
        const isCity = modalHex.area === 'city';
        const blockedByLimit = !!selectedInfo && (
          (selectedInfo.onlySettlement && isCity) ||
          (selectedInfo.onlyCity && !isCity)
        );
        const canBuild = !!buildSelected && !blockedByLimit && buildersUsed > 0;

        const hoveredInfo = buildHoverKey ? BUILDING_NAMES[buildHoverKey] : null;
        const hoverLines = hoveredInfo ? hoveredInfo.hover.split('\n') : [];

        return (
          <div onClick={() => { setModalHex(null); setBuildHoverKey(null); }} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #2b2014, #14100a)', border: '3px solid #c9a227', borderRadius: 14, padding: '14px 16px', width: 'min(780px, 95vw)', maxHeight: '88vh', overflowY: 'auto', boxShadow: '0 16px 50px rgba(0,0,0,0.85)', display: 'flex', flexDirection: 'column', gap: 12 }}>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ color: '#ffe07a', fontSize: 18 }}>Построить здание</h3>
                <button onClick={() => { setModalHex(null); setBuildHoverKey(null); }} style={{ background: 'rgba(184,74,58,0.4)', color: '#ffb0a0', border: '1px solid #b84a3a', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontFamily: 'Georgia, serif' }}>✕</button>
              </div>

              {error && <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>{error}</div>}

              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', borderBottom: '1px solid #5c4522', paddingBottom: 8 }}>
                {BUILD_TABS.map(t => (
                  <button
                    key={t.key}
                    onClick={() => { setBuildModalTab(t.key); setBuildSelected(null); setBuildHoverKey(null); }}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 8,
                      border: buildModalTab === t.key ? '1px solid #e8c547' : '1px solid #4a3a26',
                      background: buildModalTab === t.key ? 'linear-gradient(180deg, #e8d08a, #b8963b)' : '#2a1d10',
                      color: buildModalTab === t.key ? '#1a1410' : '#e8d0a0',
                      fontFamily: 'Georgia, serif',
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 10, minHeight: 120 }}>
                {tabData.items.map(itemKey => {
                  const info = BUILDING_NAMES[itemKey];
                  const active = buildSelected === itemKey;
                  return (
                    <button
                      key={itemKey}
                      onClick={() => setBuildSelected(itemKey)}
                      onMouseEnter={(e) => {
                        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                        const w = 260;
                        const h = 130;
                        let left = rect.left + rect.width / 2 - w / 2;
                        left = Math.max(10, Math.min(window.innerWidth - w - 10, left));
                        let top = rect.bottom + 8;
                        if (top + h > window.innerHeight - 10) top = rect.top - h - 8;
                        top = Math.max(10, top);
                        setBuildHoverKey(itemKey);
                        setBuildHoverPos({ left, top });
                      }}
                      onMouseLeave={() => { setBuildHoverKey(null); setBuildHoverPos(null); }}
                      style={{
                        position: 'relative',
                        background: active ? 'rgba(143,209,143,0.2)' : 'rgba(14,26,20,0.7)',
                        border: active ? '2px solid #e8c547' : '1px solid #6a5432',
                        borderRadius: 10,
                        padding: 8,
                        cursor: 'pointer',
                        color: '#e8f6ff',
                        fontFamily: 'Georgia, serif',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      <BuildingVisual type={itemKey} size={52} />
                      <div style={{ fontSize: 11, fontWeight: 700, color: '#ffe07a', textAlign: 'center', lineHeight: 1.15 }}>{info.name}</div>
                    </button>
                  );
                })}
              </div>

              {selectedInfo && buildSelected && (
                <div style={{ borderTop: '1px solid #5c4522', paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <div style={{ fontSize: 15, color: '#ffe07a', fontWeight: 700 }}>{selectedInfo.name}</div>
                    {selectedInfo.limit && (
                      <div style={{ fontSize: 12, color: '#ff5a4a', fontWeight: 700 }}>{selectedInfo.limit}</div>
                    )}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', fontSize: 13 }}>
                    <span style={{ color: '#e8c547' }}>Необходимо</span>
                    {Object.entries(selectedInfo.cost).map(([res, val]) => (
                      <span key={res} style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffe07a' }}>
                        {RESOURCE_ICONS[res] && (
                          <img src={RESOURCE_ICONS[res]} alt={res} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                        )}
                        <span>{val}</span>
                      </span>
                    ))}
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#7ec8e3' }}>
                      <span style={{ fontSize: 15 }}>⏳</span>
                      <span>{fmt(actualTime)}</span>
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ color: '#e8c547', fontSize: 13 }}>Строители</span>
                      <span style={{ color: '#d8c8a8', fontSize: 13, fontWeight: 700 }}>{buildersUsed} / {needBuilders}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={Math.max(0, Math.min(availPop, needBuilders))}
                      value={buildersUsed}
                      onChange={(e) => setBuildBuilders(Number(e.target.value))}
                      style={{ width: '100%', cursor: 'pointer' }}
                    />
                    <div style={{ fontSize: 11, color: '#a89878' }}>
                      Свободно населения: {availPop}. Если взять меньше строителей — время увеличится.
                    </div>
                  </div>

                  {blockedByLimit && (
                    <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>
                      {selectedInfo.limit}. Постройка здесь невозможна.
                    </div>
                  )}
                                    {!blockedByLimit && buildersUsed === 0 && (
                    <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center' }}>
                      Нужно выделить хотя бы одного строителя.
                    </div>
                  )}

                  {isAdmin && (
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', background: 'rgba(201,162,39,0.12)', border: '1px solid #6a5432', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', fontSize: 13, color: '#ffe07a', fontWeight: 700 }}>
                      <input type="checkbox" checked={buildInstant} onChange={(e) => setBuildInstant(e.target.checked)} style={{ cursor: 'pointer', accentColor: '#c9a227', width: 16, height: 16 }} />
                      ⚡ Построить мгновенно (админ)
                    </label>
                  )}

                  <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 4 }}>
                                        <button
                      disabled={buildLoading || !canBuild}
                      onClick={() => {
                        if (!canBuild || !buildSelected) return;
                        handleBuild(
                          buildSelected,
                          modalHex.cell?.id ?? 0,
                          modalHex.cell?.local_x ?? 0,
                          modalHex.cell?.local_y ?? 0,
                          buildersUsed
                        );
                      }}
                      style={{
                        padding: '8px 22px',
                        background: canBuild ? 'linear-gradient(180deg, #f5d76e, #b8860b)' : '#3a2a18',
                        color: canBuild ? '#1a1410' : '#8a7a5a',
                        border: '2px solid #c9a227',
                        borderRadius: 8,
                        fontFamily: 'Georgia, serif',
                        fontWeight: 700,
                        fontSize: 14,
                        cursor: (buildLoading || !canBuild) ? 'not-allowed' : 'pointer',
                        opacity: (buildLoading || !canBuild) ? 0.6 : 1,
                      }}
                    >
                      {buildLoading ? 'Строим...' : 'Строить'}
                    </button>
                    <button
                      onClick={() => { setModalHex(null); setBuildHoverKey(null); }}
                      style={{
                        padding: '8px 22px',
                        background: '#3a2a18',
                        color: '#ffe07a',
                        border: '2px solid #c9a227',
                        borderRadius: 8,
                        fontFamily: 'Georgia, serif',
                        fontWeight: 700,
                        fontSize: 14,
                        cursor: 'pointer',
                      }}
                    >
                      Отмена
                    </button>
                  </div>
                </div>
              )}
            </div>

            {buildHoverKey && hoveredInfo && buildHoverPos && (
              <div
                style={{
                  position: 'fixed',
                  left: buildHoverPos.left,
                  top: buildHoverPos.top,
                  width: 260,
                  zIndex: 2000,
                  background: 'rgba(18,14,10,0.97)',
                  border: '1px solid #9a8a6a',
                  borderRadius: 8,
                  padding: '8px 10px',
                  textAlign: 'left',
                  pointerEvents: 'none',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.8)',
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, color: '#ffffff', marginBottom: 4 }}>{hoveredInfo.name}</div>
                {hoverLines.map((line, i) => (
                  <div key={i} style={{ fontSize: 11, color: '#d0e0e8', lineHeight: 1.35 }}>
                    {buildHoverKey === 'alchemist' && line.includes('+5/час') ? (
                      <>
                        {line.split('+5/час')[0]}
                        <svg width="13" height="13" viewBox="0 0 24 24" style={{ verticalAlign: 'middle', margin: '0 2px' }}>
                          <path d="M9 3h6v2l-1 1v4l5 9a2 2 0 0 1-1.7 3H6.7A2 2 0 0 1 5 19l5-9V6L9 5V3z" fill="#4aa3ff" stroke="#a0d8ff" strokeWidth="1.4" strokeLinejoin="round" />
                          <circle cx="12" cy="17" r="2" fill="#cfe8ff" opacity="0.85" />
                        </svg>
                        +5/час
                      </>
                    ) : line}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })()}

            {upgradeModal && (
        <UpgradeModal
          type={upgradeModal.type}
          level={upgradeModal.level}
          city={city}
          army={army}
          loading={loading}
          error={error}
          onClose={() => { setUpgradeModal(null); setError(''); }}
          onConfirm={(buildersUsed) => {
            const t = upgradeModal;
            setUpgradeModal(null);
            handleUpgrade(t.type, t.buildingId, buildersUsed);
          }}
        />
      )}

                       {enterModalType && (() => {
            const info = BUILDING_NAMES[enterModalType];
            const currentBuilding = enterModalBuildingId ? buildings.find(b => b.id === enterModalBuildingId) : undefined;
            const lvl = currentBuilding?.level ?? 1;
           
              if (enterModalType === 'townhall') {
              return (
                <TownhallEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? lvl}
                  city={city}
                  buildings={buildings}
                  army={army}
                  race={player.race || ''}
                  onClose={() => setEnterModalType(null)}
                />
              );
            }
            if (false) {
                return (
                  <TownhallEnterModal
                    info={info}
                    lvl={currentBuilding?.level ?? lvl}
                    city={city}
                    buildings={buildings}
                    army={army}
                    race={player.race || ''}
                    onClose={() => setEnterModalType(null)}
                  />
                );
              }
                                                if (enterModalType === 'diplomacy') {
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <DiplomacyEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? 1}
                  cellNumber={cell?.cell_number ?? null}
                  onClose={() => setEnterModalType(null)}
                />
              );
            }

            if (enterModalType === 'market') {
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <MarketEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? 1}
                  city={city}
                  cellNumber={cell?.cell_number ?? null}
                  onClose={() => setEnterModalType(null)}
                />
              );
            }

                                                if (enterModalType === 'merchant_school') {
              const schools = buildings.filter(b => b.type === 'merchant_school');
              const curIdx = schools.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <MerchantSchoolModal
                  info={info}
                  lvl={currentBuilding?.level ?? lvl}
                  city={city}
                  training={state?.training || []}
                  now={now}
                  buildingId={enterModalBuildingId ?? 0}
                  trainedCount={currentBuilding?.trained_count ?? 0}
                  cellNumber={cell?.cell_number ?? null}
                  schoolCount={schools.length}
                  onPrev={() => { if (schools.length > 0) setEnterModalBuildingId(schools[((curIdx < 0 ? 0 : curIdx) - 1 + schools.length) % schools.length].id); }}
                  onNext={() => { if (schools.length > 0) setEnterModalBuildingId(schools[((curIdx < 0 ? 0 : curIdx) + 1) % schools.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onTrain={(c, b) => handleTrain('merchant', c, b, enterModalBuildingId ?? undefined)}
                />
              );
            }

            if (enterModalType === 'tavern') {
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <TavernEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? 1}
                  cellNumber={cell?.cell_number ?? null}
                  onClose={() => setEnterModalType(null)}
                />
              );
            }

            if (enterModalType === 'servants') {
              const academies = buildings.filter(b => b.type === 'servants');
              const curIdx = academies.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <ServantsAcademyEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? 1}
                  city={city}
                  training={state?.training || []}
                  now={now}
                  buildingId={enterModalBuildingId ?? 0}
                  cellNumber={cell?.cell_number ?? null}
                  servantsAcademyCount={academies.length}
                  onPrev={() => { if (academies.length > 0) setEnterModalBuildingId(academies[((curIdx < 0 ? 0 : curIdx) - 1 + academies.length) % academies.length].id); }}
                  onNext={() => { if (academies.length > 0) setEnterModalBuildingId(academies[((curIdx < 0 ? 0 : curIdx) + 1) % academies.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onTrain={(c, b) => handleTrain('servants', c, b, enterModalBuildingId ?? undefined)}
                />
              );
            }

            if (enterModalType === 'sword_academy') {
              const academies = buildings.filter(b => b.type === 'sword_academy');
              const curIdx = academies.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <SwordAcademyEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? 1}
                  city={city}
                  training={state?.training || []}
                  now={now}
                  buildingId={enterModalBuildingId ?? 0}
                  cellNumber={cell?.cell_number ?? null}
                  swordAcademyCount={academies.length}
                  onPrev={() => { if (academies.length > 0) setEnterModalBuildingId(academies[((curIdx < 0 ? 0 : curIdx) - 1 + academies.length) % academies.length].id); }}
                  onNext={() => { if (academies.length > 0) setEnterModalBuildingId(academies[((curIdx < 0 ? 0 : curIdx) + 1) % academies.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onTrain={(c, b) => handleTrain('warrior', c, b, enterModalBuildingId ?? undefined)}
                />
              );
            }

            if (enterModalType === 'cavalry_barracks') {
              const barrack = buildings.filter(b => b.type === 'cavalry_barracks');
              const curIdx = barrack.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <CavalryBarracksEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? 1}
                  city={city}
                  training={state?.training || []}
                  now={now}
                  buildingId={enterModalBuildingId ?? 0}
                  cellNumber={cell?.cell_number ?? null}
                  cavalryBarracksCount={barrack.length}
                  onPrev={() => { if (barrack.length > 0) setEnterModalBuildingId(barrack[((curIdx < 0 ? 0 : curIdx) - 1 + barrack.length) % barrack.length].id); }}
                  onNext={() => { if (barrack.length > 0) setEnterModalBuildingId(barrack[((curIdx < 0 ? 0 : curIdx) + 1) % barrack.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onTrain={(c, b) => handleTrain('cavalry', c, b, enterModalBuildingId ?? undefined)}
                />
              );
            }

            if (enterModalType === 'sky_academy') {
              const academies = buildings.filter(b => b.type === 'sky_academy');
              const curIdx = academies.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <SkyAcademyEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? 1}
                  city={city}
                  training={state?.training || []}
                  now={now}
                  buildingId={enterModalBuildingId ?? 0}
                  cellNumber={cell?.cell_number ?? null}
                  skyAcademyCount={academies.length}
                  onPrev={() => { if (academies.length > 0) setEnterModalBuildingId(academies[((curIdx < 0 ? 0 : curIdx) - 1 + academies.length) % academies.length].id); }}
                  onNext={() => { if (academies.length > 0) setEnterModalBuildingId(academies[((curIdx < 0 ? 0 : curIdx) + 1) % academies.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onTrain={(c, b) => handleTrain('sky', c, b, enterModalBuildingId ?? undefined)}
                />
              );
            }

            if (enterModalType === 'archer_barracks') {
              const barrack = buildings.filter(b => b.type === 'archer_barracks');
              const curIdx = barrack.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              const training = state?.training || [];
              return (
                <ArcherBarracksEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? 1}
                  city={city}
                  training={training}
                  now={now}
                  buildingId={enterModalBuildingId ?? 0}
                  cellNumber={cell?.cell_number ?? null}
                  archerBarracksCount={barrack.length}
                  onPrev={() => { if (barrack.length > 0) setEnterModalBuildingId(barrack[((curIdx < 0 ? 0 : curIdx) - 1 + barrack.length) % barrack.length].id); }}
                  onNext={() => { if (barrack.length > 0) setEnterModalBuildingId(barrack[((curIdx < 0 ? 0 : curIdx) + 1) % barrack.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onTrain={(c, b) => handleTrain('archer', c, b, enterModalBuildingId ?? undefined)}
                />
              );
            }

            if (enterModalType === 'monastery') {
              const monasteries = buildings.filter(b => b.type === 'monastery');
              const curIdx = monasteries.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <MonasteryEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? 1}
                  city={city}
                  training={state?.training || []}
                  now={now}
                  buildingId={enterModalBuildingId ?? 0}
                  cellNumber={cell?.cell_number ?? null}
                  monasteryCount={monasteries.length}
                  onPrev={() => { if (monasteries.length > 0) setEnterModalBuildingId(monasteries[((curIdx < 0 ? 0 : curIdx) - 1 + monasteries.length) % monasteries.length].id); }}
                  onNext={() => { if (monasteries.length > 0) setEnterModalBuildingId(monasteries[((curIdx < 0 ? 0 : curIdx) + 1) % monasteries.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onTrain={(c, b) => handleTrain('monk', c, b, enterModalBuildingId ?? undefined)}
                />
              );
            }

            if (enterModalType === 'dungeon') {
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              const prisoners = (currentBuilding as any)?.dungeon_prisoners || [];
              return (
                <DungeonEnterModal
                  level={currentBuilding?.level ?? 1}
                  cellNumber={cell?.cell_number ?? null}
                  prisoners={prisoners}
                  onClose={() => setEnterModalType(null)}
                />
              );
            }

            if (enterModalType === 'construction_academy') {
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <ConstructionAcademyEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? 1}
                  city={city}
                  training={state?.training || []}
                  now={now}
                  buildingId={enterModalBuildingId ?? 0}
                  trainedCount={currentBuilding?.trained_count ?? 0}
                  cellNumber={cell?.cell_number ?? null}
                  onClose={() => setEnterModalType(null)}
                  onTrain={(c, b) => handleTrain('builder', c, b, enterModalBuildingId ?? undefined)}
                />
              );
            }

            if (enterModalType === 'discovery_academy') {
              const academies = buildings.filter(b => b.type === 'discovery_academy');
              const curIdx = academies.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <DiscoveryAcademyEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? 1}
                  city={city}
                  training={state?.training || []}
                  now={now}
                  buildingId={enterModalBuildingId ?? 0}
                  trainedCount={currentBuilding?.trained_count ?? 0}
                  cellNumber={cell?.cell_number ?? null}
                  academyCount={academies.length}
                  researchActive={!!(currentBuilding as any)?.research_active}
                  researchSpeed={(currentBuilding as any)?.research_speed || 'normal'}
                  researchUnderground={!!(currentBuilding as any)?.research_underground}
                  onPrev={() => { if (academies.length > 0) setEnterModalBuildingId(academies[((curIdx < 0 ? 0 : curIdx) - 1 + academies.length) % academies.length].id); }}
                  onNext={() => { if (academies.length > 0) setEnterModalBuildingId(academies[((curIdx < 0 ? 0 : curIdx) + 1) % academies.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onTrain={(c, b) => handleTrain('researcher', c, b, enterModalBuildingId ?? undefined)}
                  onToggleResearch={() => { if (enterModalBuildingId) handleResearchToggle(enterModalBuildingId); }}
                  onChangeSpeed={(sp) => { if (enterModalBuildingId) handleResearchSpeed(enterModalBuildingId, sp); }}
                  onChangeUnderground={(ug) => { if (enterModalBuildingId) handleResearchUnderground(enterModalBuildingId, ug); }}
                />
              );
            }

            if (enterModalType === 'watch_yard') {
              const yards = buildings.filter(b => b.type === 'watch_yard');
              const curIdx = yards.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <WatchYardEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? 1}
                  city={city}
                  training={state?.training || []}
                  now={now}
                  buildingId={enterModalBuildingId ?? 0}
                  trainedCount={currentBuilding?.trained_count ?? 0}
                  cellNumber={cell?.cell_number ?? null}
                  watchYardCount={yards.length}
                  onPrev={() => { if (yards.length > 0) setEnterModalBuildingId(yards[((curIdx < 0 ? 0 : curIdx) - 1 + yards.length) % yards.length].id); }}
                  onNext={() => { if (yards.length > 0) setEnterModalBuildingId(yards[((curIdx < 0 ? 0 : curIdx) + 1) % yards.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onTrain={(c, b) => handleTrain('watchman', c, b, enterModalBuildingId ?? undefined)}
                />
              );
            }

                                    if (enterModalType === 'reflection_chamber') {
              const chambers = buildings.filter(b => b.type === 'reflection_chamber');
              const curIdx = chambers.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <ReflectionChamberEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? 1}
                  city={city}
                  training={state?.training || []}
                  now={now}
                  buildingId={enterModalBuildingId ?? 0}
                  trainedCount={currentBuilding?.trained_count ?? 0}
                  cellNumber={cell?.cell_number ?? null}
                  chamberCount={chambers.length}
                  onPrev={() => { if (chambers.length > 0) setEnterModalBuildingId(chambers[((curIdx < 0 ? 0 : curIdx) - 1 + chambers.length) % chambers.length].id); }}
                  onNext={() => { if (chambers.length > 0) setEnterModalBuildingId(chambers[((curIdx < 0 ? 0 : curIdx) + 1) % chambers.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onTrain={(c, b) => handleTrain('reflector', c, b, enterModalBuildingId ?? undefined)}
                />
              );
            }

            if (enterModalType === 'vision_sanctuary') {
              const sanctuaries = buildings.filter(b => b.type === 'vision_sanctuary');
              const curIdx = sanctuaries.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <VisionSanctuaryEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? lvl}
                  city={city}
                  training={state?.training || []}
                  now={now}
                  buildingId={enterModalBuildingId ?? 0}
                  trainedCount={currentBuilding?.trained_count ?? 0}
                  cellNumber={cell?.cell_number ?? null}
                  visionSanctuaryCount={sanctuaries.length}
                  onPrev={() => { if (sanctuaries.length > 0) setEnterModalBuildingId(sanctuaries[((curIdx < 0 ? 0 : curIdx) - 1 + sanctuaries.length) % sanctuaries.length].id); }}
                  onNext={() => { if (sanctuaries.length > 0) setEnterModalBuildingId(sanctuaries[((curIdx < 0 ? 0 : curIdx) + 1) % sanctuaries.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onTrain={(c, b) => handleTrain('seer', c, b, enterModalBuildingId ?? undefined)}
                />
              );
            }

                                    if (enterModalType === 'scout_house') {
              const scoutHouses = buildings.filter(b => b.type === 'scout_house');
              const curIdx = scoutHouses.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <ScoutHouseEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? lvl}
                  city={city}
                  training={state?.training || []}
                  now={now}
                  buildingId={enterModalBuildingId ?? 0}
                  trainedCount={currentBuilding?.trained_count ?? 0}
                  cellNumber={cell?.cell_number ?? null}
                  scoutHouseCount={scoutHouses.length}
                  onPrev={() => { if (scoutHouses.length > 0) setEnterModalBuildingId(scoutHouses[((curIdx < 0 ? 0 : curIdx) - 1 + scoutHouses.length) % scoutHouses.length].id); }}
                  onNext={() => { if (scoutHouses.length > 0) setEnterModalBuildingId(scoutHouses[((curIdx < 0 ? 0 : curIdx) + 1) % scoutHouses.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onTrain={(c, b) => handleTrain('scout', c, b, enterModalBuildingId ?? undefined)}
                />
              );
            }

if (enterModalType === 'house') {
              const houses = buildings.filter(b => b.type === 'house');
              const curIdx = houses.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <HouseEnterModal
                  level={currentBuilding?.level ?? 1}
                  population={city.population}
                  maxPopulation={city.max_population}
                  cellNumber={cell?.cell_number ?? null}
                  
                  houseCount={houses.length}
                                    onPrev={() => { setEnterModalBuildingId(houses[(curIdx - 1 + houses.length) % houses.length].id); }}
                  onNext={() => { setEnterModalBuildingId(houses[(curIdx + 1) % houses.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onShop={() => alert('Магазин — скоро.')}
                />
              );
            }

            if (enterModalType === 'alchemist') {
              const labs = buildings.filter(b => b.type === 'alchemist');
              const curIdx = labs.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <AlchemistEnterModal
                  level={currentBuilding?.level ?? 1}
                  cellNumber={cell?.cell_number ?? null}
                  scientists={currentBuilding?.scientists ?? 0}
                  labCount={labs.length}
                  onPrev={() => { if (labs.length > 0) setEnterModalBuildingId(labs[((curIdx < 0 ? 0 : curIdx) - 1 + labs.length) % labs.length].id); }}
                  onNext={() => { if (labs.length > 0) setEnterModalBuildingId(labs[((curIdx < 0 ? 0 : curIdx) + 1) % labs.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onChangeScientists={(n) => { if (enterModalBuildingId) handleSetScientists(enterModalBuildingId, n); }}
                />
              );
            }

            if (enterModalType === 'warehouse') {
              const whs = buildings.filter(b => b.type === 'warehouse');
              const curIdx = whs.findIndex(b => b.id === enterModalBuildingId);
              return (
                <WarehouseEnterModal
                  level={currentBuilding?.level ?? 1}
                  whCount={whs.length}
                  onPrev={() => { if (whs.length > 0) setEnterModalBuildingId(whs[((curIdx < 0 ? 0 : curIdx) - 1 + whs.length) % whs.length].id); }}
                  onNext={() => { if (whs.length > 0) setEnterModalBuildingId(whs[((curIdx < 0 ? 0 : curIdx) + 1) % whs.length].id); }}
                  onClose={() => setEnterModalType(null)}
                />
              );
            }

            if (enterModalType === 'magic_bastion') {
              const bastions = buildings.filter(b => b.type === 'magic_bastion');
              const curIdx = bastions.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <MagicBastionEnterModal
                  level={currentBuilding?.level ?? 1}
                  cellNumber={cell?.cell_number ?? null}
                  bastionCount={bastions.length}
                  army={army}
                  onPrev={() => { if (bastions.length > 0) setEnterModalBuildingId(bastions[((curIdx < 0 ? 0 : curIdx) - 1 + bastions.length) % bastions.length].id); }}
                  onNext={() => { if (bastions.length > 0) setEnterModalBuildingId(bastions[((curIdx < 0 ? 0 : curIdx) + 1) % bastions.length].id); }}
                  onClose={() => setEnterModalType(null)}
                />
              );
            }

            if (enterModalType === 'tower') {
              const towers = buildings.filter(b => b.type === 'tower');
              const curIdx = towers.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <TowerEnterModal
                  level={currentBuilding?.level ?? 1}
                  cellNumber={cell?.cell_number ?? null}
                  towerCount={towers.length}
                  onPrev={() => { if (towers.length > 0) setEnterModalBuildingId(towers[((curIdx < 0 ? 0 : curIdx) - 1 + towers.length) % towers.length].id); }}
                  onNext={() => { if (towers.length > 0) setEnterModalBuildingId(towers[((curIdx < 0 ? 0 : curIdx) + 1) % towers.length].id); }}
                  onClose={() => setEnterModalType(null)}
                />
              );
            }

            if (enterModalType === 'fortification') {
              const forts = buildings.filter(b => b.type === 'fortification');
              const curIdx = forts.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <FortificationEnterModal
                  level={currentBuilding?.level ?? 1}
                  cellNumber={cell?.cell_number ?? null}
                  fortCount={forts.length}
                  onPrev={() => { if (forts.length > 0) setEnterModalBuildingId(forts[((curIdx < 0 ? 0 : curIdx) - 1 + forts.length) % forts.length].id); }}
                  onNext={() => { if (forts.length > 0) setEnterModalBuildingId(forts[((curIdx < 0 ? 0 : curIdx) + 1) % forts.length].id); }}
                  onClose={() => setEnterModalType(null)}
                />
              );
            }

            if (enterModalType === 'steelmine') {
              const mines = buildings.filter(b => b.type === 'steelmine');
              const curIdx = mines.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <SteelmineEnterModal
                  level={currentBuilding?.level ?? 1}
                  cellNumber={cell?.cell_number ?? null}
                  workers={currentBuilding?.workers ?? 0}
                  steelmineCount={mines.length}
                  city={city}
                  onPrev={() => { if (mines.length > 0) setEnterModalBuildingId(mines[((curIdx < 0 ? 0 : curIdx) - 1 + mines.length) % mines.length].id); }}
                  onNext={() => { if (mines.length > 0) setEnterModalBuildingId(mines[((curIdx < 0 ? 0 : curIdx) + 1) % mines.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onChangeWorkers={(n) => { if (enterModalBuildingId) handleSetWorkers(enterModalBuildingId, n); }}
                />
              );
            }

            if (enterModalType === 'farm') {
              const farms = buildings.filter(b => b.type === 'farm');
              const curIdx = farms.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <FarmEnterModal
                  level={currentBuilding?.level ?? 1}
                  cellNumber={cell?.cell_number ?? null}
                  workers={currentBuilding?.workers ?? 0}
                  farmCount={farms.length}
                  city={city}
                  onPrev={() => { if (farms.length > 0) setEnterModalBuildingId(farms[((curIdx < 0 ? 0 : curIdx) - 1 + farms.length) % farms.length].id); }}
                  onNext={() => { if (farms.length > 0) setEnterModalBuildingId(farms[((curIdx < 0 ? 0 : curIdx) + 1) % farms.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onChangeWorkers={(n) => { if (enterModalBuildingId) handleSetWorkers(enterModalBuildingId, n); }}
                />
              );
            }

            if (enterModalType === 'goldmine') {
              const mines = buildings.filter(b => b.type === 'goldmine');
              const curIdx = mines.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <GoldmineEnterModal
                  level={currentBuilding?.level ?? 1}
                  cellNumber={cell?.cell_number ?? null}
                  workers={currentBuilding?.workers ?? 0}
                  goldmineCount={mines.length}
                  city={city}
                  onPrev={() => { if (mines.length > 0) setEnterModalBuildingId(mines[((curIdx < 0 ? 0 : curIdx) - 1 + mines.length) % mines.length].id); }}
                  onNext={() => { if (mines.length > 0) setEnterModalBuildingId(mines[((curIdx < 0 ? 0 : curIdx) + 1) % mines.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onChangeWorkers={(n) => { if (enterModalBuildingId) handleSetWorkers(enterModalBuildingId, n); }}
                />
              );
            }

            if (enterModalType === 'quarry') {
              const quarries = buildings.filter(b => b.type === 'quarry');
              const curIdx = quarries.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <QuarryEnterModal
                  level={currentBuilding?.level ?? 1}
                  cellNumber={cell?.cell_number ?? null}
                  workers={currentBuilding?.workers ?? 0}
                  quarryCount={quarries.length}
                  city={city}
                  onPrev={() => { if (quarries.length > 0) setEnterModalBuildingId(quarries[((curIdx < 0 ? 0 : curIdx) - 1 + quarries.length) % quarries.length].id); }}
                  onNext={() => { if (quarries.length > 0) setEnterModalBuildingId(quarries[((curIdx < 0 ? 0 : curIdx) + 1) % quarries.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onChangeWorkers={(n) => { if (enterModalBuildingId) handleSetWorkers(enterModalBuildingId, n); }}
                />
              );
            }

            if (enterModalType === 'sawmill') {
              const sawmills = buildings.filter(b => b.type === 'sawmill');
              const curIdx = sawmills.findIndex(b => b.id === enterModalBuildingId);
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <SawmillEnterModal
                  level={currentBuilding?.level ?? 1}
                  cellNumber={cell?.cell_number ?? null}
                  workers={currentBuilding?.workers ?? 0}
                  sawmillCount={sawmills.length}
                  city={city}
                  onPrev={() => { if (sawmills.length > 0) setEnterModalBuildingId(sawmills[((curIdx < 0 ? 0 : curIdx) - 1 + sawmills.length) % sawmills.length].id); }}
                  onNext={() => { if (sawmills.length > 0) setEnterModalBuildingId(sawmills[((curIdx < 0 ? 0 : curIdx) + 1) % sawmills.length].id); }}
                  onClose={() => setEnterModalType(null)}
                  onChangeWorkers={(n) => { if (enterModalBuildingId) handleSetWorkers(enterModalBuildingId, n); }}
                />
              );
            }

            if (enterModalType === 'temple') {
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <TempleEnterModal
                  level={currentBuilding?.level ?? 1}
                  cellNumber={cell?.cell_number ?? null}
                  army={army}
                  building={currentBuilding}
                  now={now}
                  onClose={() => setEnterModalType(null)}
                  onResurrect={async () => {
                    if (!token || !enterModalBuildingId) return;
                    await api('/api/temple/resurrect', 'POST', { buildingId: enterModalBuildingId }, token);
                    await refreshAll();
                  }}
                />
              );
            }

            if (enterModalType === 'vault') {
              const cell: any = territoryCells.find((c: any) => c.building_id === enterModalBuildingId);
              return (
                <VaultEnterModal
                  info={info}
                  lvl={currentBuilding?.level ?? 1}
                  cellNumber={cell?.cell_number ?? null}
                  onClose={() => setEnterModalType(null)}
                />
              );
            }

            

                        return (
              <div onClick={() => setEnterModalType(null)} style={{ position: 'fixed', inset: 0, zIndex: 1400, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div onClick={(e) => e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #241a10, #120d08)', border: '2px solid #c9a227', borderRadius: 14, padding: '18px 22px', width: 'min(420px, 90vw)', textAlign: 'center', boxShadow: '0 12px 40px rgba(0,0,0,0.85)' }}>
                  <h3 style={{ color: '#ffe07a', fontSize: 18, marginBottom: 6 }}>{info.name} · ур. {lvl}</h3>
                  <p style={{ color: '#d8c8a8', fontSize: 13, marginBottom: 8 }}>{info.desc}</p>
                  <p style={{ color: '#7ec8e3', fontSize: 12, marginBottom: 14 }}>Эффект: {getBuildingOutputText(enterModalType, lvl)}</p>

                  {error && (
                    <div style={{ background: 'rgba(184,74,58,0.35)', border: '1px solid #b84a3a', borderRadius: 6, padding: 6, fontSize: 12, color: '#ffb0a0', textAlign: 'center', marginBottom: 10 }}>
                      {error}
                    </div>
                  )}

                  {(() => {
                    const recruitable = RECRUIT_MAP[enterModalType] || [];
                    if (recruitable.length === 0) return null;
                    return (
                      <div style={{ marginTop: 4, marginBottom: 12, borderTop: '1px solid #4a3a26', paddingTop: 10 }}>
                        <div style={{ fontSize: 14, color: '#e8c547', fontWeight: 700, marginBottom: 8 }}>Найм войск</div>
                        {recruitable.map((ut) => {
                          const u = UNIT_NAMES[ut];
                          const cost = UNIT_COSTS[ut];
                          const cnt = army.find(a => a.unit_type === ut)?.count ?? 0;
                          return (
                            <div key={ut} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 6, background: 'rgba(14,20,16,0.7)', border: '1px solid #4a3a26', borderRadius: 8, padding: '6px 8px' }}>
                              <div style={{ textAlign: 'left', fontSize: 12, color: '#d8c8a8' }}>
                                <span style={{ color: '#ffe07a', fontWeight: 700 }}>{u.name}</span> (сейчас: {cnt})
                                <div style={{ fontSize: 11, color: '#a89878' }}>
                                  {cost.gold ? `${cost.gold} зол. ` : ''}
                                  {cost.wood ? `${cost.wood} дер. ` : ''}
                                  {cost.stone ? `${cost.stone} кам. ` : ''}
                                  {cost.food ? `${cost.food} еды ` : ''}
                                  {cost.steel ? `${cost.steel} стали ` : ''}
                                  {cost.population ? `${cost.population} нас.` : ''}
                                </div>
                              </div>
                              <button
                                onClick={() => handleRecruit(ut)}
                                disabled={loading}
                                style={{ padding: '6px 12px', background: 'linear-gradient(180deg, #f5d76e, #b8860b)', color: '#1a1410', border: '1px solid #c9a227', borderRadius: 6, fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 12, cursor: loading ? 'not-allowed' : 'pointer' }}
                              >
                                Нанять
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}

                  <button onClick={() => setEnterModalType(null)} style={{ padding: '8px 18px', background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 8, fontFamily: 'Georgia, serif', cursor: 'pointer' }}>Закрыть</button>
                </div>
              </div>
            );
          })()}
            {tileMode && (
        <div style={{ position: 'fixed', top: 16, left: '50%', transform: 'translateX(-50%)', zIndex: 600, background: 'rgba(20,14,8,0.95)', border: '2px solid #c9a227', borderRadius: 10, padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Georgia, serif', color: '#ffe07a', boxShadow: '0 0 20px rgba(255,224,122,0.4)', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 12, fontWeight: 700 }}>Стена: {Math.round(wallZoom * 100)}%</span>
          <button onClick={() => setWallZoom(z => Math.max(0.4, Math.round((z - 0.1) * 10) / 10))} style={{ width: 34, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', fontSize: 16 }} title="Уменьшить стену">−</button>
          <button onClick={() => setWallZoom(z => Math.min(2.0, Math.round((z + 0.1) * 10) / 10))} style={{ width: 34, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', fontSize: 16 }} title="Увеличить стену">+</button>

          <span style={{ width: 1, height: 24, background: '#5c4522', margin: '0 4px' }} />

          <span style={{ fontSize: 12, fontWeight: 700 }}>Фон: {Math.round(bgZoom * 100)}%</span>
          <button onClick={() => setBgZoom(z => Math.max(0.4, Math.round((z - 0.1) * 10) / 10))} style={{ width: 34, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', fontSize: 16 }} title="Уменьшить фон">−</button>
          <button onClick={() => setBgZoom(z => Math.min(2.0, Math.round((z + 0.1) * 10) / 10))} style={{ width: 34, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', fontSize: 16 }} title="Увеличить фон">+</button>

          <span style={{ width: 1, height: 24, background: '#5c4522', margin: '0 4px' }} />

          <span style={{ fontSize: 12, fontWeight: 700 }}>Двигать стену:</span>
          <button onClick={() => setWallObjects(prev => prev.map(o => ({ ...o, x: o.x - 10 })))} style={{ width: 34, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', fontSize: 14 }}>←</button>
          <button onClick={() => setWallObjects(prev => prev.map(o => ({ ...o, x: o.x + 10 })))} style={{ width: 34, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', fontSize: 14 }}>→</button>
          <button onClick={() => setWallObjects(prev => prev.map(o => ({ ...o, y: o.y - 10 })))} style={{ width: 34, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', fontSize: 14 }}>↑</button>
          <button onClick={() => setWallObjects(prev => prev.map(o => ({ ...o, y: o.y + 10 })))} style={{ width: 34, height: 28, background: '#3a2a18', color: '#ffe07a', border: '1px solid #c9a227', borderRadius: 4, cursor: 'pointer', fontSize: 14 }}>↓</button>

          <button onClick={() => setTileMode(false)} style={{ marginLeft: 6, padding: '6px 14px', background: 'linear-gradient(180deg, #8fd18f, #4a7fb8)', color: '#0a1a10', border: '2px solid #7ec8e3', borderRadius: 6, cursor: 'pointer', fontSize: 12, fontWeight: 700 }}>Готово</button>
        </div>
      )}
    </div>
  );
}
// redeploy
