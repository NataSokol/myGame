'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'Questions',
      [
        // История
        {
          question: 'Кто был первым президентом США?',
          answer: 'Джордж Вашингтон',
          price: 100,
          topicId: 1,
        },
        {
          question: 'В каком году началась Вторая мировая война?',
          answer: '1939',
          price: 200,
          topicId: 1,
        },
        {
          question: 'Кто был фараоном Древнего Египта?',
          answer: 'Тутанхамон',
          price: 300,
          topicId: 1,
        },
        {
          question: 'У кого было прозвище "Царь Иван Грозный"?',
          answer: 'Иван IV',
          price: 400,
          topicId: 1,
        },
        {
          question: 'Какая битва считается решающей в Завоевании Англии?',
          answer: 'Битва при Гастингсе',
          price: 500,
          topicId: 1,
        },

        // География
        {
          question: 'Столица Франции?',
          answer: 'Париж',
          price: 100,
          topicId: 2,
        },
        {
          question: 'Какой самый высокий водопад в мире?',
          answer: 'Анхель',
          price: 200,
          topicId: 2,
        },
        {
          question: 'Где находится пустыня Сахара?',
          answer: 'Африка',
          price: 300,
          topicId: 2,
        },
        {
          question: 'Какое озеро считается самым глубоким в мире?',
          answer: 'Байкал',
          price: 400,
          topicId: 2,
        },
        {
          question: 'Как называется столица Австралии?',
          answer: 'Канберра',
          price: 500,
          topicId: 2,
        },

        // Наука
        {
          question: 'Кто открыл закон всемирного тяготения?',
          answer: 'Исаак Ньютон',
          price: 100,
          topicId: 3,
        },
        {
          question: 'Какая планета находится ближе всего к Солнцу?',
          answer: 'Меркурий',
          price: 200,
          topicId: 3,
        },
        { question: 'Что такое H2O?', answer: 'Вода', price: 300, topicId: 3 },
        {
          question: 'Кто разработал теорию относительности?',
          answer: 'Альберт Эйнштейн',
          price: 400,
          topicId: 3,
        },
        {
          question: 'Что изучает биология?',
          answer: 'Живые организмы',
          price: 500,
          topicId: 3,
        },

        // Спорт
        {
          question: 'В каком виде спорта можно увидеть шляпы в игре?',
          answer: 'Футбол',
          price: 100,
          topicId: 4,
        },
        {
          question:
            'Как называется удар в гольф, когда мяч попадает в лунку одним ударом?',
          answer: 'Hole-in-one',
          price: 200,
          topicId: 4,
        },
        {
          question: 'Кто выиграл Чемпионат мира по футболу в 2018 году?',
          answer: 'Франция',
          price: 300,
          topicId: 4,
        },
        {
          question: 'Сколько игроков в баскетбольной команде на поле?',
          answer: 'Пять',
          price: 400,
          topicId: 4,
        },
        {
          question: 'Как называется самый быстрый человек в мире?',
          answer: 'Усэйн Болт',
          price: 500,
          topicId: 4,
        },

        // Искусство
        {
          question: 'Кто написал "Мону Лизу"?',
          answer: 'Леонардо да Винчи',
          price: 100,
          topicId: 5,
        },
        {
          question: 'Какой художник известен своими картинами подсолнухов?',
          answer: 'Винсент Ван Гог',
          price: 200,
          topicId: 5,
        },
        {
          question: 'Кто написал симфонию "Бетховен 5"?',
          answer: 'Людвиг ван Бетховен',
          price: 300,
          topicId: 5,
        },
        {
          question:
            'Какой стиль в архитектуре характеризуется арками и колоннами?',
          answer: 'Классический',
          price: 400,
          topicId: 5,
        },
        {
          question: 'Кто снял фильм "Интерстеллар"?',
          answer: 'Кристофер Нолан',
          price: 500,
          topicId: 5,
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Questions', null, {});
  },
};
