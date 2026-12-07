import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  currentLang: 'zh' | 'en' | 'jp' = 'en';

  title = 'resume';
  resumeData = {
    zh: {
      name: '李彥鋒',
      position: '現居台灣',
      skills: '技能',
      cpu_languages: '程式語言',
      frameworks: '開發框架',
      Databases_Tools: '資料庫和工具',
      education: '教育程度',
      school: '中原大學',
      department: '電子工程學系 學士',
      language: '語言能力',
      chinese: '中文',
      chinese_level: '母語',
      japanese: '日文',
      english: '英文',
      profile: '個人簡介',
      profile_content: '具備全端開發經驗的 <strong>Java 後端工程師</strong>，專長於構建可擴展的 API 與自動化流程。具備團隊合作與公部門跨單位協調經驗，熱衷於利用技術提升用戶效率，並已取得日檢 N1 認證以應對全球化技術環境。',
      experience: '經歷',
      experiences: [
        {
          title: '<strong>台南市政府東山區公所</strong> | 約雇人員 (2026.07 - 2026.10)',
          list: [
            '規劃並執行全區防災演練，負責防災物資盤點、管理與調度作業。',
            '協調跨機關與各里緊急應變聯繫，確保災害發生時資訊傳遞與行政支援順暢。',
            '處理區公所日常行政文書、公文簽核及民眾服務相關業務。'
          ]
        },
        {
          title: '<strong>Java 全端開發實務班</strong> | 專案：GOGOBUY (2025.09 - 2026.03)',
          list: [
            '使用 <strong>Java</strong> 設計並實作商店管理與銷售統計的 RESTful APIs。',
            '開發<strong>圖像識別系統</strong>，實現商店資料自動輸入，顯著減少人工登錄時間。',
            '與前端工程師合作，使用 <strong>Angular</strong> 確保數據無縫整合。'
          ]
        },
        {
          title: '<strong>日本雲雀餐飲集團（Skylark Group）</strong> | 餐廳外場人員（東京） (2024.10 - 2025.03)',
          list: [
            '負責餐廳外場顧客接待、點餐引導及桌邊結帳等第一線服務作業。',
            '運用<strong>日文與英文</strong>服務日本當地及各國觀光客群，確保高峰時段出餐與服務流程順暢。',
            '與內場廚房團隊密切配合，在快節奏的日本職場環境中維持高效率的團隊協作。'
          ]
        }
      ],
      projects: '專案作品',
      project_title: '<strong>GOGOBUY - 團購平台</strong>',
      project_list: [
        '<strong>後端重點：</strong>開發提供即時數據洞察的銷售分析模組。',
        '<strong>創新技術：</strong>整合 <strong>OCR/物件偵測</strong> 技術以簡化商家入駐流程。',
        '<strong>開發工具：</strong>Eclipse, Git/GitHub, MySQL。'
      ]
    },
    en: {
      name: 'YENFENG LEE',
      position: 'Based in Taiwan (Open to Relocation to Japan)',
      skills: 'SKILLS',
      cpu_languages: 'Languages',
      frameworks: 'Frameworks',
      Databases_Tools: 'Databases & Tools',
      education: 'EDUCATION',
      school: 'Chung Yuan Christian University (CYCU)',
      department: 'Bachelor of Electronic Engineering',
      language: 'LANGUAGES',
      chinese: 'Chinese',
      chinese_level: 'Native',
      japanese: 'Japanese',
      english: 'English',
      profile: 'PROFILE',
      profile_content: '<strong>Java Backend Engineer</strong> with full-stack development experience, specializing in building scalable APIs and automating manual processes. Proven ability to work in agile teams and cross-agency environments, holding JLPT N1 certification for global technical collaboration.',
      experience: 'EXPERIENCE',
      experiences: [
        {
          title: '<strong>Dongshan District Office, Tainan City Government</strong> | Contract Administrative Staff (2026.07 - 2026.10)',
          list: [
            'Planned and executed district-wide disaster prevention drills, managing emergency supply reserves and logistics.',
            'Coordinated cross-agency emergency responses to ensure smooth communication and administrative support.',
            'Handled official documentation, administrative workflows, and public service operations.'
          ]
        },
        {
          title: '<strong>Java Full-Stack Development Program</strong> | Group Project: GOGOBUY (2025.09 - 2026.03)',
          list: [
            'Designed and implemented RESTful APIs for store management and sales statistics using <strong>Java</strong>.',
            'Engineered an <strong>Image Recognition System</strong> to automate store data entry, reducing manual input time significantly.',
            'Collaborated with front-end developers using <strong>Angular</strong> to ensure seamless data integration.'
          ]
        },
        {
          title: '<strong>Skylark Group (Japan)</strong> | Front-of-House Restaurant Staff, Tokyo (2024.10 - 2025.03)',
          list: [
            'Managed front-of-house customer reception, table service, and checkout operations in a fast-paced Tokyo restaurant.',
            'Served domestic and international guests using both <strong>Japanese and English</strong> during peak hours.',
            'Collaborated closely with kitchen staff to maintain high service efficiency under Japanese workplace standards.'
          ]
        }
      ],
      projects: 'PROJECTS',
      project_title: '<strong>GOGOBUY - Groupbuy Platform</strong>',
      project_list: [
        '<strong>Backend Focus:</strong> Developed sales analytics modules providing real-time data insights.',
        '<strong>Innovation:</strong> Integrated <strong>OCR/Object Detection</strong> to streamline merchant onboarding.',
        '<strong>Tools:</strong> Eclipse, Git/GitHub, MySQL.'
      ]
    },
    jp: {
      name: 'LEE YENFENG',
      position: '台湾在住（日本への転居・赴任可能）',
      skills: 'スキル',
      cpu_languages: 'プログラミング言語',
      frameworks: 'フレームワーク',
      Databases_Tools: 'DB・ツール',
      education: '学歴',
      school: '中原大学（台湾）',
      department: '電子工学科卒業（学士）',
      language: '語学力',
      chinese: '中国語',
      chinese_level: '母国語',
      japanese: '日本語',
      english: '英語',
      profile: '自己紹介',
      profile_content: 'フルスタック開発の経験を持つ <strong>Javaバックエンドエンジニア</strong>です。スケーラブルなAPI構築や業務自動化を得意としています。アジャイルチームでの開発や行政機関での部門間調整の経験があり、日本語能力試験N1を取得しておりグローバルな環境で活躍できます。',
      experience: '職務経歴',
      experiences: [
        {
          title: '<strong>台南市政府東山区公所（区役所）</strong> | 嘱託職員 (2026.07 - 2026.10)',
          list: [
            '区全体の防災訓練の企画・実施、および防災備蓄品の在庫管理・調達業務を担当。',
            '関係機関や地域との緊急時対応の連絡・調整を行い、円滑な情報伝達と行政支援を推進。',
            '公文書の作成・管理および窓口対応などの一般行政事務を遂行。'
          ]
        },
        {
          title: '<strong>Javaフルスタック開発研修</strong> | プロジェクト：GOGOBUY (2025.09 - 2026.03)',
          list: [
            '<strong>Java</strong>を用いた店舗管理および売上統計用RESTful APIの設計・実装。',
            '<strong>画像認識システム</strong>を導入し、店舗データ入力作業の自動化を実現（作業時間を大幅に短縮）。',
            '<strong>Angular</strong>を使用し、フロントエンドとバックエンドのシームレスなデータ連携を実現。'
          ]
        },
        {
          title: '<strong>株式会社すかいらーくレストランツ（東京）</strong> | ホールスタッフ (2024.10 - 2025.03)',
          list: [
            '都内店舗にて接客・案内・オーダー対応・レジ業務などのホール業務全般を担当。',
            '<strong>日本語および英語</strong>を活用し、日本人のお客様や訪日外国人客へスムーズな接客を提供。',
            'キッチンスタッフと密に連携し、ピーク時においても迅速かつ丁寧な店舗運営に貢献。'
          ]
        }
      ],
      projects: '主要プロジェクト',
      project_title: '<strong>GOGOBUY - 共同購入プラットフォーム</strong>',
      project_list: [
        '<strong>バックエンド：</strong>リアルタイムなデータ分析を可能にする売上管理モジュールの開発。',
        '<strong>イノベーション：</strong><strong>OCR/物体検知</strong>技術を統合し、加盟店の登録プロセスを簡素化。',
        '<strong>ツール：</strong>Eclipse, Git/GitHub, MySQL。'
      ]
    }
  }

  // 文本閘
  get content() {
    return this.resumeData[this.currentLang];
  }

  // 切換
  setLanguage(lang: 'zh' | 'en' | 'jp') {
    this.currentLang = lang;
  }
}
