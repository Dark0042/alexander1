// app/page.tsx
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import {
  Settings,
  Share2,
  Edit,
  FileText,
  Users,
  UserPlus,
  Heart,
  Mail,
  Globe,
  Github,
  Twitter,
  Linkedin,
  Calendar,
  Tag,
  Image as ImageIcon,
  Film,
  Bookmark,
  Home,
  Shield,
  Lock,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";

export default function ProfilePage() {
  return (
    // Основной контейнер страницы с отступами
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      {/* Ограничиваем ширину контента и центрируем */}
      <div className="container mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* ШАПКА ПРОФИЛЯ */}
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {/* Аватар */}
            <Avatar className="h-20 w-20 border-4 border-white shadow-lg dark:border-gray-800">
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            {/* Основная информация */}
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Веряскин Александр</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Frontend разработчик</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">@alex_dev</p>
              <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">Создаю интерфейсы и учусь новому 🚀</p>
            </div>
          </div>
          {/* Кнопки действий */}
          <div className="flex gap-2 self-end sm:self-center">
            <Button variant="outline" size="sm">
              <Edit className="mr-2 h-4 w-4" />
              Редактировать
            </Button>
            <Button variant="outline" size="icon">
              <Share2 className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* БЛОК СТАТИСТИКИ */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Card>
            <CardContent className="flex flex-col items-center p-4">
              <FileText className="h-6 w-6 text-blue-500" />
              <span className="mt-2 text-2xl font-bold">42</span>
              <span className="text-xs text-gray-500">Публикации</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center p-4">
              <Users className="h-6 w-6 text-green-500" />
              <span className="mt-2 text-2xl font-bold">1.2k</span>
              <span className="text-xs text-gray-500">Подписчики</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center p-4">
              <UserPlus className="h-6 w-6 text-purple-500" />
              <span className="mt-2 text-2xl font-bold">350</span>
              <span className="text-xs text-gray-500">Подписки</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex flex-col items-center p-4">
              <Heart className="h-6 w-6 text-red-500" />
              <span className="mt-2 text-2xl font-bold">3.4k</span>
              <span className="text-xs text-gray-500">Лайки</span>
            </CardContent>
          </Card>
        </div>

        {/* СЕКЦИЯ "О СЕБЕ" */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Левая колонка: Биография и навыки */}
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">О себе</h2>
            <p className="mt-2 text-gray-700 dark:text-gray-300">
              Привет! Я фронтенд-разработчик с опытом работы более 3 лет. 
              Специализируюсь на React, Next.js и Tailwind CSS. В свободное 
              время веду технический блог и участвую в опенсорс-проектах. 
              Люблю превращать сложные задачи в простые и понятные интерфейсы.
            </p>
            <div className="mt-4">
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Навыки</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {["React", "Next.js", "TypeScript", "Tailwind", "UI/UX"].map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                  >
                    <Tag className="mr-1 h-3 w-3" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Правая колонка: Контакты */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Контакты</h2>
            <ul className="mt-2 space-y-2 text-sm">
              <li className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Mail className="h-4 w-4" />
                <a href="mailto:ivan@example.com" className="hover:underline">alex@example.com</a>
              </li>
              <li className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Globe className="h-4 w-4" />
                <a href="#" className="hover:underline">alex.dev</a>
              </li>
              <li className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Github className="h-4 w-4" />
                <a href="#" className="hover:underline">github.com/alex</a>
              </li>
              <li className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Twitter className="h-4 w-4" />
                <a href="#" className="hover:underline">@alex_dev</a>
              </li>
              <li className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Calendar className="h-4 w-4" />
                <span>Регистрация: Март 2023</span>
              </li>
            </ul>
          </div>
        </div>

        {/* НАВИГАЦИЯ ПО КОНТЕНТУ (ТАБЫ) */}
        <div className="mt-8">
          <Tabs defaultValue="posts" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="posts">Все посты</TabsTrigger>
              <TabsTrigger value="media">Медиа</TabsTrigger>
              <TabsTrigger value="docs">Документы</TabsTrigger>
              <TabsTrigger value="favorites">Избранное</TabsTrigger>
            </TabsList>
            <TabsContent value="posts" className="mt-4">
              <Card>
                <CardContent className="p-4">
                  <p>Список всех постов пользователя...</p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="media">
              <Card>
                <CardContent className="p-4">
                  <p>Фото и видео...</p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="docs">
              <Card>
                <CardContent className="p-4">
                  <p>Документы и файлы...</p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="favorites">
              <Card>
                <CardContent className="p-4">
                  <p>Избранные материалы...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* ПОДВАЛ (FOOTER) */}
        <footer className="mt-12 border-t border-gray-200 pt-8 dark:border-gray-800">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            {/* Левая часть: Логотип и копирайт */}
            <div className="flex items-center gap-2">
              <Home className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                © 2026 Платформа. Все права защищены.
              </span>
            </div>

            {/* Центральная часть: Ссылки */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
              <a href="#" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">
                О нас
              </a>
              <span className="hidden h-4 w-px bg-gray-300 dark:bg-gray-700 sm:inline-block" />
              <a href="#" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">
                Поддержка
              </a>
              <span className="hidden h-4 w-px bg-gray-300 dark:bg-gray-700 sm:inline-block" />
              <a href="#" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">
                Блог
              </a>
              <span className="hidden h-4 w-px bg-gray-300 dark:bg-gray-700 sm:inline-block" />
              <a href="#" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">
                Вакансии
              </a>
            </div>

            {/* Правая часть: Конфиденциальность + Соцсети */}
            <div className="flex items-center gap-4">
              <div className="flex gap-3 text-xs">
                <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-gray-500 dark:hover:text-gray-300">
                  Конфиденциальность
                </a>
                <span className="h-4 w-px bg-gray-300 dark:bg-gray-700" />
                <a href="#" className="text-gray-500 hover:text-gray-700 dark:text-gray-500 dark:hover:text-gray-300">
                  Условия
                </a>
              </div>
              {/* Иконки соцсетей */}
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Instagram className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Youtube className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}