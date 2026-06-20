const data = {
  elements: [

    {
      category_name: "Офис",
      img_path: "https://static.designschool.ru/uploads/2023/08/1665497969_1-cobrio-club-p-sovremennii-ofis-dizain-interera-dizain-vk-1.jpg",
      title: "Современный офис"
    },
    {
      category_name: "Офис",
      img_path: "https://office-dv.ru/upload/iblock/f59/2m2rfp6cmzfdqwyg2pnc2t3n0hf3iuk9.jpg",
      title: "Рабочее пространство"
    },
    {
      category_name: "Офис",
      img_path: "https://www.nayada.ru/upload/s1/files/nodus_items/0004/2248/attaches/peregovornaya-2.jpg",
      title: "Переговорная комната"
    },

   
    {
      category_name: "Команда",
      img_path: "https://www.kickidler.ru/assets/image-cache/images/tickets/2037/2037.56a72ded.jpg",
      title: "Совещание команды"
    },
    {
      category_name: "Команда",
      img_path: "https://gb.ru/blog/wp-content/uploads/2022/06/jason-goodman-bzqU01v-G54-unsplash.jpg.webp",
      title: "Работа в группе"
    },
    {
      category_name: "Команда",
      img_path: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80",
      title: "Планирование"
    },

    
    {
      category_name: "Технологии",
      img_path: "https://topolyok.com.ua/upload/iblock/206/206044a92f1a6d24411f89529a530ec2.png",
      title: "Электроника"
    },
    {
      category_name: "Технологии",
      img_path: "https://static.tildacdn.com/tild3333-3333-4439-b430-343930386535/zbra-marketing-h_kuT.jpg",
      title: "Разработка"
    },
    {
      category_name: "Технологии",
      img_path: "https://mnogochernil.ru/newsroom/wp-content/uploads/2019/03/canon-wg7440.jpg",
      title: "Высокотехнологичный ринтер"
    },

 
    {
      category_name: "Финансы",
      img_path: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
      title: "Аналитика"
    },
    {
      category_name: "Финансы",
      img_path: "https://analytikaplus.ru/wp-content/uploads/d8c082722f51c815598492c5f25f8dd1.jpg",
      title: "Бизнес-данные"
    },

    
    {
      category_name: "Маркетинг",
      img_path: "https://onikiforova.ru/wp-content/uploads/company-strategy-1.jpg",
      title: "Стратегия"
    },
    {
      category_name: "Маркетинг",
      img_path: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkiArSLQR9rYtPfB1HUNG2b6OKZ-to39msDKJKldfD1perP-JBG8s6uYo&s=10",
      title: "Презентация"
    }
  ]
};

const categories = [...new Set(
  data.elements.map(item => item.category_name)
 
)];

const filtersContainer = document.getElementById('filters');

// кнопка все
const allBtn = document.createElement('button'); 
allBtn.textContent = 'Все';                       
allBtn.className = 'filter-btn active';           
allBtn.addEventListener('click', () => filterGallery('all')); 
filtersContainer.appendChild(allBtn);             

// кнопка для каждой категории
categories.forEach(category => {
  const btn = document.createElement('button');
  btn.textContent = category;
  btn.className = 'filter-btn';
  btn.addEventListener('click', () => filterGallery(category));
  filtersContainer.appendChild(btn);
});

const gallery = document.getElementById('gallery');

// функция создания одной карточки
function createCard(item) {
  const card = document.createElement('div');
  card.className = 'card';

  card.dataset.category = item.category_name;

  card.innerHTML = `
    <img src="${item.img_path}" alt="${item.title}" loading="lazy" />
    <div class="card-body">
      <span class="card-category">${item.category_name}</span>
      <p class="card-title">${item.title}</p>
    </div>
  `;

  return card; 
}

data.elements.forEach(item => {
  gallery.appendChild(createCard(item));
});

function filterGallery(selectedCategory) {

  const allButtons = document.querySelectorAll('.filter-btn');

  allButtons.forEach(btn => btn.classList.remove('active'));

  allButtons.forEach(btn => {
    if (btn.textContent === selectedCategory || (selectedCategory === 'all' && btn.textContent === 'Все')) {
      btn.classList.add('active');
    }
  });

  const cards = document.querySelectorAll('.card'); 
  let visibleCount = 0; // считаем сколько карточек видно

  cards.forEach(card => {
    if (selectedCategory === 'all' || card.dataset.category === selectedCategory) {
      card.style.display = 'block'; // показываем карточку
      visibleCount++;
    } else {
      card.style.display = 'none'; // скрываем карточку
    }
  });

  const emptyMsg = document.getElementById('emptyMsg');
  emptyMsg.style.display = visibleCount === 0 ? 'block' : 'none';
}
