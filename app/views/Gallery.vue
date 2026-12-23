
<template>

    <section class="gallery">
        <div class="container">
            <div class="gallery-wrapper">
                <div class="gallery-item gallery-item--title">
                    <h2>{{ t("gallery.ITEM_TITLE") }}</h2>
                </div>
                <div v-for="(item, index) in gallery" :key="index" class="gallery-item image">
                    <img :src="item" alt="" />
                </div>
            </div>
        </div>
    </section>

</template>

<script setup lang="ts">

const { t } = useI18n()

interface GalleryData {
  gallery: {
    url: string[]
  }
}

const { data } = await useFetch<GalleryData>('/api/gallery')

const gallery = computed(() => data.value?.gallery?.url ?? [])

</script>

<style scoped lang="css">

.gallery {
    padding: 40px 0;
}

.gallery-wrapper {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    overflow: hidden;
    border-radius: 24px;
}

.gallery-item {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 140px;
    cursor: pointer;
}

.gallery-item--title {
    padding: 0 26px;
    background: #fff;
}

.gallery-item--title::before,
.gallery-item--title::after {
    content: '';
    position: absolute;
    background: #7c5bf1;
    left: 0;
    height: 13px;
    right: 0;
    width: 100%;
}

.gallery-item--title::before {
    top: 0;
}

.gallery-item--title::after {
    bottom: 0;
}

.gallery h2 {
    color: var(--Dark);
    text-align: center;
    font-size: 24px;
    font-weight: 900;
    line-height: 1;
    font-style: normal;
}

.gallery-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.gallery-item.image:after {
    background: rgba(124,91,241,.6) url('../assets/icons/resize.svg') no-repeat center;
    content: '';
    position: absolute;
    inset: 0;
    transition: .2s;
    opacity: 0;
}

.gallery-item.image:hover:after {
    opacity: 1;
}

@media (max-width: 1088px) {
    .gallery-wrapper {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
    }
}

@media (max-width: 1040px) {
    .gallery-wrapper {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>