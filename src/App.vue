<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
</script>

<template>
    <div class="flex justify-center pr-4 pl-4">
        <div class="flex flex-col max-w-5xl gap-6">
            <div class="w-full flex gap-6 flex-col pt-16 pb-16">
                <p class="text-xl font-medium text-center text-zinc-700">
                    Разработчик и учитель
                </p>
                <h1 class="text-4xl font-bold text-center text-zinc-900">
                    Максим Вайсбеккер
                </h1>
                <p class="text-xl font-medium text-center text-zinc-700">
                    Решаю проблемы с помощью информационных технологий
                </p>
            </div>

            <div class="flex gap-6 w-full flex-col sm:flex-row">
                <Card class="w-full">
                    <CardHeader>
                        <CardTitle class="text-2xl">Кто я</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>Максим Вайсбеккер</p>
                        <p>19 лет</p>
                        <p>Братск • Россия</p>
                        <br />
                        <p>
                            <a href="tel:+79996846621">+7 (999) 684-66-21</a>
                        </p>
                        <p>
                            <a href="mailto:mvaydev@gmail.com"
                                >mvaydev@gmail.com</a
                            >
                        </p>
                    </CardContent>
                </Card>
                <Card class="w-full">
                    <CardHeader>
                        <CardTitle class="text-2xl">Обо мне</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>
                            Больше 6-ти лет занимаюсь разработкой. Заканчиваю
                            последний курс учебы на программиста. Люблю изучать
                            новое и стараюсь применять это в работе. Поработал в
                            разных сферах и имею большой кругозор в технологиях.
                            Прочитал больше десяти книг про разработку. В
                            свободное время занимаюсь спортом и готовлю.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
</template>

<style scoped></style>
