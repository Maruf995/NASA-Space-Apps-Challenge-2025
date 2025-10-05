import React, { useState } from 'react';
import { Card } from './components/Card';
import { TimelineItem } from './components/TimelineItem';
import { DataChart } from './components/DataChart';
import { MapWidget } from './components/MapWidget';
import { MusicControl } from './components/CloudsAndMusic';
import { SkyBackground } from './components/SkyBackground';
import { TechnicalPanel } from './components/TechnicalPanel';
import { LiveDataFeed } from './components/LiveDataFeed';
import { SystemStatus } from './components/SystemStatus';
import { FlightTrajectory } from './components/FlightTrajectory';
import { Model3DViewer } from './components/Model3DViewer';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './components/ui/table';

export default function App() {
  const [activeTimelineStep, setActiveTimelineStep] = useState(3);

  // Mock telemetry data
  const altitudeData = Array.from({ length: 20 }, (_, i) => ({
    time: `${i * 5}s`,
    value: Math.sin(i * 0.3) * 500 + 800 + Math.random() * 100
  }));

  const pressureData = Array.from({ length: 20 }, (_, i) => ({
    time: `${i * 5}s`,
    value: 1013 - i * 15 + Math.random() * 20
  }));

  const temperatureData = Array.from({ length: 20 }, (_, i) => ({
    time: `${i * 5}s`,
    value: 20 - i * 2 + Math.random() * 5
  }));

  const timelineSteps = [
    {
      title: "Концепция и планирование",
      description: "Определение целей миссии, технических требований и ограничений проекта CanSat",
      detailedDescription: "На этом этапе команда определяет основные цели миссии, проводит анализ требований и ограничений. Создается техническое задание, выбираются основные компоненты и определяется бюджет проекта. Разрабатывается план работ и временные рамки для каждого этапа.",
      imageUrl: "https://images.unsplash.com/photo-1581092335331-5e00ac65e934?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFubmluZyUyMGRlc2lnbiUyMHNrZXRjaGVzJTIwZW5naW5lZXJpbmd8ZW58MXx8fHwxNzU5NTU4MTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      keyPoints: [
        "Определение научных целей миссии",
        "Анализ технических ограничений (размер, вес, бюджет)",
        "Выбор основных датчиков и компонентов",
        "Создание технического задания",
        "Планирование временных рамок проекта"
      ],
      duration: "1-2 недели",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" /></svg>
    },
    {
      title: "Проектирование корпуса CanSat",
      description: "3D моделирование защитного корпуса с учетом размещения всех компонентов",
      detailedDescription: "Создание детальной 3D модели корпуса CanSat в программах CAD (SolidWorks, Fusion 360). Учитываются размеры всех компонентов, воздушные потоки, места крепления антенн и датчиков. Корпус должен защитить электронику от ударов при приземлении.",
      imageUrl: "https://images.unsplash.com/photo-1600869009498-8d429f88d4f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMG1vZGVsaW5nJTIwY2FkJTIwZGVzaWdufGVufDF8fHx8MTc1OTU1ODE1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      keyPoints: [
        "Создание 3D модели в CAD программе",
        "Учет размещения всех компонентов",
        "Проектирование системы крепления",
        "Расчет прочности конструкции",
        "Оптимизация аэродинамических свойств"
      ],
      duration: "1-2 недели",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" /></svg>
    },
    {
      title: "Создание электронной схемы",
      description: "Разработка печатной платы, выбор компонентов и создание принципиальной схемы",
      detailedDescription: "Разработка принципиальной электрической схемы и проектирование печатной платы (PCB). Выбор оптимальных компонентов по соотношению цена/качество/размер. Создание схемы разводки печатной платы с учетом EMI/EMC требований.",
      imageUrl: "https://images.unsplash.com/photo-1729843420196-1ff32bb39db5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXJjdWl0JTIwYm9hcmQlMjBlbGVjdHJvbmljcyUyMHBjYnxlbnwxfHx8fDE3NTk1NTgxNjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      keyPoints: [
        "Создание принципиальной электрической схемы",
        "Выбор компонентов и их спецификация",
        "Проектирование печатной платы (PCB)",
        "Расчет энергопотребления системы",
        "Проверка совместимости компонентов"
      ],
      duration: "2-3 недели",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" /></svg>
    },
    {
      title: "Разработка двигателя ракеты",
      description: "Проектирование твердотопливного двигателя, расчет тяги и времени работы",
      detailedDescription: "Проектирование твердотопливного ракетного двигателя. Расчет импульса тяги, времени работы и высоты полета. Выбор топливной смеси и проектирование камеры сгорания. Создание системы воспламенения и безопасности.",
      imageUrl: "https://images.unsplash.com/photo-1637946902191-57cf1fe3c056?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrZXQlMjBlbmdpbmUlMjBkZXNpZ24lMjBtYW51ZmFjdHVyaW5nfGVufDF8fHx8MTc1OTU1ODE2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      keyPoints: [
        "Расчет характеристик двигателя",
        "Выбор твердого топлива",
        "Проектирование камеры сгорания",
        "Создание системы воспламенения",
        "Тестирование статической тяги"
      ],
      duration: "2-3 недели",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
    },
    {
      title: "3D печать корпуса CanSat",
      description: "Изготовление корпуса на 3D принтере из ABS пластика с последующей обработкой",
      detailedDescription: "Печать корпуса CanSat на 3D принтере из ABS пластика. Подготовка файлов для печати, настройка параметров печати. Последующая обработка деталей: шлифовка, покраска, установка резьбовых вставок.",
      imageUrl: "https://images.unsplash.com/photo-1758387836566-6a342434f5b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMHByaW50aW5nJTIwbWFudWZhY3R1cmluZyUyMHByb3RvdHlwZXxlbnwxfHx8fDE3NTk1NTgxNjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      keyPoints: [
        "Подготовка STL файл��в для печати",
        "Настройка параметров 3D принтера",
        "Печать деталей корпуса",
        "Пост-обработка: шлифовка и покраска",
        "Установка резьбовых вставок и креплений"
      ],
      duration: "1 неделя",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6z" /></svg>
    },
    {
      title: "Сборка электроники CanSat",
      description: "Пайка компонентов, установка сенсоров и тестирование всех электронных систем",
      detailedDescription: "Пайка всех электронных компонентов на печатную плату. Установка датчиков, микроконтроллера, радиомодуля и других компонентов. Тестирование каждой подсистемы отдельно и всей системы в целом.",
      imageUrl: "https://images.unsplash.com/photo-1744368191937-8fe5fde474a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljcyUyMGFzc2VtYmx5JTIwc29sZGVyaW5nJTIwY29tcG9uZW50c3xlbnwxfHx8fDE3NTk1NTgxNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      keyPoints: [
        "Пайка компонентов на печатную плату",
        "Установка датчиков и периферии",
        "Подключение системы питания",
        "Тестирование каждого компонента",
        "Проверка целостности электрических соединений"
      ],
      duration: "2 недели",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" /></svg>
    },
    {
      title: "Изготовление корпуса ракеты",
      description: "Создание корпуса ракеты из картона или фанеры, установка направляющих и стабилизаторов",
      detailedDescription: "Изготовление корпуса ракеты-носителя из прочных материалов. Установка стабилизаторов для устойчивого полета. Создание отсека для размещения CanSat и системы его отделения на нужной высоте.",
      imageUrl: "https://images.unsplash.com/photo-1577801347179-8356c29eb6fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrZXQlMjBib2R5JTIwbWFudWZhY3R1cmluZyUyMHdvcmtzaG9wfGVufDF8fHx8MTc1OTU1ODE3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      keyPoints: [
        "Изготовление корпуса из фанеры/картона",
        "Установка стабилизаторов",
        "Создание отсека для CanSat",
        "Монтаж системы разделения",
        "Покраска и финальная обработка"
      ],
      duration: "1-2 недели",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2L3 14h14l-7-12z" /></svg>
    },
    {
      title: "Программирование и прошивка",
      description: "Написание кода для Arduino, настройка сбора данных и телеметрии",
      detailedDescription: "Разработка программного обеспечения для микроконтроллера Arduino. Создание алгоритмов сбора данных с датчиков, их обработки и передачи по радиоканалу. Программирование логики работы системы во время полета.",
      imageUrl: "https://images.unsplash.com/photo-1588690154757-badf4644190f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmR1aW5vJTIwcHJvZ3JhbW1pbmclMjBjb2RlJTIwZGV2ZWxvcG1lbnR8ZW58MXx8fHwxNzU5NTU4MTgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      keyPoints: [
        "Программирование Arduino на C++",
        "Создание алгоритмов сбора данных",
        "Настройка радиосвязи",
        "Программирование системы логирования",
        "Отладка и тестирование кода"
      ],
      duration: "2-3 недели",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" /></svg>
    },
    {
      title: "Наземные испытания",
      description: "Тестирование всех систем в лабораторных условиях, калибровка сенсоров",
      detailedDescription: "Комплексное тестирование всех систем CanSat в лабораторных условиях. Калибровка датчиков, проверка радиосвязи, тестирование программного обеспечения. Имитация условий полета и проверка реакции системы.",
      imageUrl: "https://images.unsplash.com/photo-1627704671340-0969d7dbac25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXN0aW5nJTIwbGFib3JhdG9yeSUyMGVxdWlwbWVudCUyMGluc3RydW1lbnRzfGVufDF8fHx8MTc1OTU1ODE4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      keyPoints: [
        "Калибровка всех датчиков",
        "Тестирование радиосвязи",
        "Проверка системы питания",
        "Симуляция условий полета",
        "Тестирование программного обеспечения"
      ],
      duration: "1 неделя",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    },
    {
      title: "Интеграция CanSat в ракету",
      description: "Установка CanSat в носовую часть ракеты, подключение системы разделения",
      detailedDescription: "Установка готового CanSat в отсек ракеты-носителя. Подключение системы автоматического разделения, которая сработает на заданной высоте. Финальная проверка всех систем перед запуском.",
      imageUrl: "https://images.unsplash.com/photo-1562875340-a1bd9800d25d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrZXQlMjBpbnRlZ3JhdGlvbiUyMGFzc2VtYmx5JTIwYWVyb3NwYWNlfGVufDF8fHx8MTc1OTU1ODE4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      keyPoints: [
        "Установка CanSat в ракету",
        "Подключение системы разделения",
        "Настройка таймера разделения",
        "Финальная проверка систем",
        "Герметизация отсека"
      ],
      duration: "2-3 дня",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" /></svg>
    },
    {
      title: "Подготовка к запуску",
      description: "Финальная проверка систем, зарядка аккумуляторов, подготовка стартовой площадки",
      detailedDescription: "Подготовка к запуску включает зарядку всех аккумуляторов, финальную проверку всех систем, подготовку стартовой площадки и наземной станции приема телеметрии. Проверка погодных условий для запуска.",
      imageUrl: "https://images.unsplash.com/photo-1671163377628-a1542b9de075?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXVuY2glMjBwcmVwYXJhdGlvbiUyMHJvY2tldCUyMGNvdW50ZG93bnxlbnwxfHx8fDE3NTk1NTgxOTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      keyPoints: [
        "Зарядка аккумуляторов",
        "Проверка наземной станции",
        "Подготовка стартовой площадки",
        "Проверка погодных условий",
        "Финальная проверка всех систем"
      ],
      duration: "1 день",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" /></svg>
    },
    {
      title: "Запуск и полет",
      description: "Старт ракеты с CanSat, достижение апогея и разделение полезной нагрузки",
      detailedDescription: "Момент истины - запуск ракеты с CanSat на борту. Ракета поднимается на заданную высоту (обычно 1-2 км), в апогее происходит разделение CanSat от ракеты, после чего начинается его автономный полет с парашютом.",
      imageUrl: "https://images.unsplash.com/photo-1758464643301-e4122c014fb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrZXQlMjBsYXVuY2glMjBzcGFjZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU5NDc3OTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      keyPoints: [
        "Старт ракеты с площадки",
        "Подъем на заданную высоту",
        "Разделение CanSat в апогее",
        "Раскрытие парашюта",
        "Начало автономного полета"
      ],
      duration: "5-10 минут",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2L3 14h14l-7-12z" /></svg>
    },
    {
      title: "Сбор данных в полете",
      description: "Запись телеметрии во время полета, передача данных на землю в реальном времени",
      detailedDescription: "Во время автономного полета CanSat собирает данные с датчиков (высота, давление, температура, ускорение) и передает их в реальном времени на наземную станцию. Все данные также записываются на SD карту для резервного хранения.",
      imageUrl: "https://images.unsplash.com/photo-1636357582639-27620e21d7c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwY29sbGVjdGlvbiUyMHRlbGVtZXRyeSUyMG1vbml0b3Jpbmd8ZW58MXx8fHwxNzU5NTU4MTk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      keyPoints: [
        "Сбор данных с датчиков",
        "Передача телеметрии по радио",
        "Запись данных на SD карту",
        "Мониторинг состояния систем",
        "Отслеживание траектории полета"
      ],
      duration: "3-5 минут",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
    },
    {
      title: "Анализ и отчет",
      description: "Обработка полученных данных, построение графиков и подготовка финального отчета",
      detailedDescription: "После успешного приземления и поиска CanSat начинается этап анализа данных. Строятся графики изменения параметров во время полета, анализируется качество работы систем, готовится подробный технический отчет о проведенной миссии.",
      imageUrl: "https://images.unsplash.com/photo-1634117622592-114e3024ff27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHlzaXMlMjBjaGFydHMlMjBncmFwaHN8ZW58MXx8fHwxNzU5NTE0NTQ1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      keyPoints: [
        "Анализ телеметрических данных",
        "Построение графиков параметров",
        "Оценка качества работы систем",
        "Подготовка технического отчета",
        "Презентация результатов"
      ],
      duration: "1-2 недели",
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
    }
  ];

  const logData = [
    { time: "00:00:15", event: "Система инициализирована", status: "OK" },
    { time: "00:00:32", event: "GPS сигнал получен", status: "OK" },
    { time: "00:01:45", event: "Запуск ракеты", status: "OK" },
    { time: "00:02:12", event: "Разделение от ракеты", status: "OK" },
    { time: "00:02:45", event: "Парашют развернут", status: "OK" },
    { time: "00:03:21", event: "Приземление", status: "OK" }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden mission-grid">
      <SkyBackground />
      <MusicControl />
      
      {/* Mission Control Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 tech-panel border-b">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-mission-cyan rounded flex items-center justify-center">
                  <span className="font-bold text-slate-900 text-sm font-mono">C</span>
                </div>
                <span className="font-bold text-mission-cyan font-mono">CANSAT MISSION CONTROL</span>
              </div>
              
              <div className="text-xs font-mono text-slate-400">
                T+ 00:02:45 | STATUS: ASCENT
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              <a href="#dashboard" className="text-xs font-mono text-slate-300 hover:text-mission-cyan transition-colors">DASH</a>
              <a href="#telemetry" className="text-xs font-mono text-slate-300 hover:text-mission-cyan transition-colors">TELEM</a>
              <a href="#specs" className="text-xs font-mono text-slate-300 hover:text-mission-cyan transition-colors">SPECS</a>
              <a href="#3dmodel" className="text-xs font-mono text-slate-300 hover:text-mission-cyan transition-colors">3D MODEL</a>
              <a href="#flight" className="text-xs font-mono text-slate-300 hover:text-mission-cyan transition-colors">FLIGHT</a>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-mission-green rounded-full animate-pulse"></div>
              <span className="text-xs font-mono text-mission-green">LIVE</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Mission Control Dashboard */}
      <section className="pt-16 pb-8">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Mission Header */}
          <div className="tech-panel rounded p-6 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-mono font-bold text-mission-cyan mb-2">
                  CANSAT MISSION BRAVO-7
                </h1>
                <p className="text-slate-300 font-mono">Educational Space Technology Project</p>
              </div>
              <div className="text-right">
                <div className="text-sm font-mono text-slate-400">MISSION ELAPSED TIME</div>
                <div className="text-2xl font-mono font-bold text-mission-orange">00:02:45</div>
              </div>
            </div>
          </div>

          {/* Live Data Feed */}
          <div className="mb-6">
            <LiveDataFeed />
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Flight Trajectory */}
            <div className="lg:col-span-2">
              <FlightTrajectory />
            </div>

            {/* System Status */}
            <div>
              <SystemStatus />
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section id="specs" className="py-8">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <TechnicalPanel title="PAYLOAD MASS" value="285" unit="g" status="online" />
            <TechnicalPanel title="RADIO FREQ" value="433.5" unit="MHz" status="online" />
            <TechnicalPanel title="MISSION TIME" value="12.5" unit="min" status="online" />
            <TechnicalPanel title="RECOVERY DIST" value="2.3" unit="km" status="warning" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Enhanced Technical Specs */}
            <TechnicalPanel title="CANSAT SUBSYSTEMS" className="h-full">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                    <div className="text-xs font-mono text-slate-400 mb-1">FLIGHT COMPUTER</div>
                    <div className="text-sm font-mono text-mission-cyan">Arduino Pro Mini</div>
                    <div className="text-xs text-slate-500">16MHz / 3.3V</div>
                  </div>
                  <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                    <div className="text-xs font-mono text-slate-400 mb-1">SENSORS</div>
                    <div className="text-sm font-mono text-mission-green">BMP280 + MPU6050</div>
                    <div className="text-xs text-slate-500">P/T/A + IMU</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                    <div className="text-xs font-mono text-slate-400 mb-1">POWER SYSTEM</div>
                    <div className="text-sm font-mono text-mission-orange">LiPo 1000mAh</div>
                    <div className="text-xs text-slate-500">3.7V / 2S1P</div>
                  </div>
                  <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                    <div className="text-xs font-mono text-slate-400 mb-1">COMMS</div>
                    <div className="text-sm font-mono text-mission-yellow">LoRa SX1278</div>
                    <div className="text-xs text-slate-500">433MHz / 20dBm</div>
                  </div>
                </div>

                <div className="bg-mission-cyan/10 border border-mission-cyan/30 p-3 rounded">
                  <div className="text-xs font-mono text-mission-cyan mb-2">RECOVERY SYSTEM</div>
                  <div className="text-sm text-slate-300">18" Ripstop Nylon Parachute</div>
                  <div className="text-xs text-slate-400">Descent Rate: ~5 m/s</div>
                </div>
              </div>
            </TechnicalPanel>

            {/* Ground Station Info */}
            <TechnicalPanel title="GROUND STATION" className="h-full">
              <div className="space-y-4">
                <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                  <div className="text-xs font-mono text-slate-400 mb-2">ANTENNA SYSTEM</div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-300">Type:</span>
                    <span className="text-mission-cyan font-mono">Yagi 433MHz</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-300">Gain:</span>
                    <span className="text-mission-cyan font-mono">12 dBi</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-300">Range:</span>
                    <span className="text-mission-green font-mono">15 km LOS</span>
                  </div>
                </div>

                <div className="bg-slate-800/50 p-3 rounded border border-slate-700">
                  <div className="text-xs font-mono text-slate-400 mb-2">TRACKING SYSTEM</div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-300">GPS:</span>
                    <span className="text-mission-green font-mono">u-blox NEO-8M</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-300">Accuracy:</span>
                    <span className="text-mission-cyan font-mono">2.5m CEP</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-300">Update Rate:</span>
                    <span className="text-mission-cyan font-mono">10 Hz</span>
                  </div>
                </div>

                <div className="bg-mission-orange/10 border border-mission-orange/30 p-3 rounded">
                  <div className="text-xs font-mono text-mission-orange mb-1">MISSION CONTROL</div>
                  <div className="text-sm text-slate-300">Real-time telemetry monitoring</div>
                  <div className="text-xs text-slate-400">Data logging & analysis</div>
                </div>
              </div>
            </TechnicalPanel>

            {/* 3D Model Viewer */}
            <TechnicalPanel title="3D MODEL VIEWER" className="h-full">
              <div className="space-y-3">
                <div className="bg-slate-900/80 rounded border border-slate-700 overflow-hidden">
                  <div className="sketchfab-embed-wrapper">
                    <iframe 
                      title="Astoria CanSat" 
                      frameBorder="0" 
                      allowFullScreen 
                      mozallowfullscreen="true" 
                      webkitallowfullscreen="true" 
                      allow="autoplay; fullscreen; xr-spatial-tracking" 
                      src="https://sketchfab.com/models/b4be28ccb27b4411ab45ed806b5cab1d/embed"
                      className="w-full h-64"
                    />
                  </div>
                </div>
                
                <div className="bg-slate-800/50 p-2 rounded border border-slate-700">
                  <div className="text-xs font-mono text-mission-cyan mb-1">INTERACTIVE MODEL</div>
                  <div className="text-xs text-slate-400">Drag to rotate • Scroll to zoom</div>
                </div>

                <div className="text-xs text-slate-500">
                  <span className="font-mono">SOURCE:</span>
                  <a 
                    href="https://sketchfab.com/3d-models/astoria-cansat-b4be28ccb27b4411ab45ed806b5cab1d" 
                    target="_blank" 
                    rel="nofollow" 
                    className="text-mission-cyan hover:text-mission-cyan/80 ml-1"
                  >
                    Astoria CanSat
                  </a>
                </div>
              </div>
            </TechnicalPanel>
          </div>

          {/* Expanded 3D Model Section */}
          <div id="3dmodel" className="mb-8">
            <Model3DViewer />
          </div>
        </div>
      </section>

      {/* Mission Timeline - Compact */}
      <section id="timeline" className="py-8">
        <div className="container mx-auto px-4 lg:px-8">
          <TechnicalPanel title="MISSION TIMELINE & PHASES">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { phase: "PRE-FLIGHT", duration: "T-00:15:00", status: "COMPLETE", desc: "System checks & calibration" },
                { phase: "LAUNCH", duration: "T+00:00:00", status: "COMPLETE", desc: "Motor ignition & liftoff" },
                { phase: "ASCENT", duration: "T+00:01:45", status: "ACTIVE", desc: "Powered flight to apogee" },
                { phase: "RECOVERY", duration: "T+00:02:15", status: "PENDING", desc: "Parachute deployment & landing" }
              ].map((phase, index) => (
                <div key={index} className={`p-3 rounded border ${
                  phase.status === 'ACTIVE' ? 'bg-mission-cyan/20 border-mission-cyan' :
                  phase.status === 'COMPLETE' ? 'bg-mission-green/20 border-mission-green' :
                  'bg-slate-800/50 border-slate-600'
                }`}>
                  <div className="text-xs font-mono text-slate-400">{phase.duration}</div>
                  <div className={`font-mono font-bold text-sm mb-1 ${
                    phase.status === 'ACTIVE' ? 'text-mission-cyan' :
                    phase.status === 'COMPLETE' ? 'text-mission-green' :
                    'text-slate-400'
                  }`}>
                    {phase.phase}
                  </div>
                  <div className="text-xs text-slate-300">{phase.desc}</div>
                </div>
              ))}
            </div>
          </TechnicalPanel>
        </div>
      </section>

      {/* Extended Telemetry Section */}
      <section id="telemetry" className="py-8">
        <div className="container mx-auto px-4 lg:px-8">
          <TechnicalPanel title="TELEMETRY & DATA ANALYSIS" className="mb-6">
            <Tabs defaultValue="realtime" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-slate-800 mb-6">
                <TabsTrigger value="realtime" className="font-mono text-xs">REAL-TIME</TabsTrigger>
                <TabsTrigger value="historical" className="font-mono text-xs">HISTORICAL</TabsTrigger>
                <TabsTrigger value="analysis" className="font-mono text-xs">ANALYSIS</TabsTrigger>
                <TabsTrigger value="logs" className="font-mono text-xs">EVENT LOGS</TabsTrigger>
              </TabsList>
              
              <TabsContent value="realtime">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <DataChart
                    title="ALTITUDE"
                    data={altitudeData}
                    color="var(--mission-cyan)"
                    unit="m"
                    icon={<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" /></svg>}
                  />
                  <DataChart
                    title="PRESSURE"
                    data={pressureData}
                    color="var(--mission-green)"
                    unit="hPa"
                    icon={<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" /></svg>}
                  />
                  <DataChart
                    title="TEMPERATURE"
                    data={temperatureData}
                    color="var(--mission-orange)"
                    unit="°C"
                    icon={<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2L3 14h14l-7-12z" /></svg>}
                  />
                </div>
              </TabsContent>
              
              <TabsContent value="historical">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-800/50 p-4 rounded border border-slate-700">
                    <div className="text-sm font-mono text-mission-cyan mb-3">MISSION STATISTICS</div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Max Altitude:</span>
                        <span className="text-mission-cyan font-mono">2,847 m</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Max Velocity:</span>
                        <span className="text-mission-orange font-mono">89.3 m/s</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Flight Duration:</span>
                        <span className="text-mission-green font-mono">08:47</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Landing Distance:</span>
                        <span className="text-mission-yellow font-mono">2.8 km</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-slate-800/50 p-4 rounded border border-slate-700">
                    <div className="text-sm font-mono text-mission-green mb-3">DATA INTEGRITY</div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Packets Received:</span>
                        <span className="text-mission-green font-mono">1,247 / 1,250</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Success Rate:</span>
                        <span className="text-mission-green font-mono">99.76%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Last Contact:</span>
                        <span className="text-mission-cyan font-mono">12:34:56</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Signal Strength:</span>
                        <span className="text-mission-yellow font-mono">-85 dBm</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="analysis">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-slate-800/50 p-4 rounded border border-slate-700">
                    <div className="text-sm font-mono text-mission-orange mb-3">PERFORMANCE ANALYSIS</div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-400">Ascent Rate</span>
                          <span className="text-mission-green font-mono">25.4 m/s avg</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <div className="bg-mission-green h-2 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-400">Descent Rate</span>
                          <span className="text-mission-cyan font-mono">6.8 m/s avg</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <div className="bg-mission-cyan h-2 rounded-full" style={{ width: '95%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-400">Recovery System</span>
                          <span className="text-mission-green font-mono">Nominal</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <div className="bg-mission-green h-2 rounded-full" style={{ width: '100%' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-slate-800/50 p-4 rounded border border-slate-700 relative">
                    <div className="text-sm font-mono text-mission-purple mb-3">ENVIRONMENTAL CONDITIONS</div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Ground Pressure:</span>
                        <span className="text-slate-300 font-mono">1013.25 hPa</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Ground Temp:</span>
                        <span className="text-slate-300 font-mono">22.4°C</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Wind Speed:</span>
                        <span className="text-mission-yellow font-mono">3.2 m/s NE</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Visibility:</span>
                        <span className="text-mission-green font-mono">12+ km</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="logs">
                <div className="tech-panel">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-mono text-mission-cyan">MISSION EVENT LOG</h3>
                    <Button size="sm" className="bg-mission-cyan text-slate-900 hover:bg-mission-cyan/80 font-mono text-xs">
                      EXPORT LOG
                    </Button>
                  </div>
                  
                  <div className="bg-slate-900 rounded p-4 font-mono text-xs max-h-64 overflow-y-auto">
                    {[
                      { time: "T+00:00:00", level: "INFO", msg: "Mission initialization complete" },
                      { time: "T+00:00:15", level: "OK", msg: "All systems nominal" },
                      { time: "T+00:00:32", level: "OK", msg: "GPS lock acquired (12 satellites)" },
                      { time: "T+00:01:45", level: "WARN", msg: "Launch sequence initiated" },
                      { time: "T+00:01:47", level: "INFO", msg: "Motor ignition detected" },
                      { time: "T+00:01:48", level: "OK", msg: "Liftoff confirmed" },
                      { time: "T+00:02:12", level: "INFO", msg: "Separation sequence activated" },
                      { time: "T+00:02:13", level: "OK", msg: "CanSat separation confirmed" },
                      { time: "T+00:02:45", level: "OK", msg: "Parachute deployment nominal" },
                      { time: "T+00:03:21", level: "INFO", msg: "Landing sequence initiated" },
                      { time: "T+00:08:47", level: "OK", msg: "Landing confirmed - mission complete" },
                    ].map((log, index) => (
                      <div key={index} className="mb-1">
                        <span className="text-slate-500">{log.time}</span>
                        <span className={`ml-3 px-2 py-0.5 rounded text-xs ${
                          log.level === 'OK' ? 'bg-mission-green/20 text-mission-green' :
                          log.level === 'WARN' ? 'bg-mission-yellow/20 text-mission-yellow' :
                          log.level === 'ERROR' ? 'bg-mission-red/20 text-mission-red' :
                          'bg-mission-cyan/20 text-mission-cyan'
                        }`}>
                          {log.level}
                        </span>
                        <span className="ml-3 text-slate-300">{log.msg}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </TechnicalPanel>
        </div>
      </section>

      {/* Mission Control Footer */}
      <footer className="py-8 border-t border-slate-700">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="tech-panel">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-sm font-mono text-mission-cyan mb-3">MISSION CONTROL CENTER</div>
                <div className="text-xs text-slate-400 mb-2">Educational CanSat Project</div>
                <div className="text-xs text-slate-500">Real-time telemetry & flight tracking system</div>
              </div>
              
              <div>
                <div className="text-sm font-mono text-mission-green mb-3">CONTACT FREQUENCIES</div>
                <div className="text-xs text-slate-400">Primary: 433.500 MHz</div>
                <div className="text-xs text-slate-400">Backup: 434.075 MHz</div>
                <div className="text-xs text-slate-400">APRS: 144.390 MHz</div>
              </div>
              
              <div>
                <div className="text-sm font-mono text-mission-orange mb-3">SYSTEM STATUS</div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 bg-mission-green rounded-full animate-pulse"></div>
                  <span className="text-slate-400">All systems operational</span>
                </div>
                <div className="text-xs text-slate-500 mt-1">Last update: {new Date().toISOString().split('T')[1].split('.')[0]} UTC</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}