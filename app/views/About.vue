 
<template>

    <section class="about">
        <div class="container">
            <a href="https://www.youtube.com/watch?v=Y8_yZkxiumk" class="about-wrapper" target="_blank" rel="noopener noreferrer">
                <img src="../assets/img/art.webp" alt="" />
                <div class="about-inner">
                    <div class="about-content">
                        <div class="about-play">
                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10 36V4L36 20.4571L10 36Z" fill="white"></path>
                            </svg>
                        </div>
                        <p>
                            {{ t("about.TITLE") }}
                            <span>{{ t("about.TIME") }}</span>
                        </p>
                    </div>
                </div>
            </a>
        </div>
    </section>

</template>

<script setup lang="ts">

const { t } = useI18n()

</script>

<style scoped lang="css">

.about-wrapper {
    position: relative;
    display: flex;
    height: 234px;
    align-items: center;
    gap: 26px;
    border-radius: 44px;
    background: url('../assets/img/default.jpg') no-repeat center / cover;
    cursor: pointer;
}

.about img {
    position: absolute;
    bottom: 0;
    max-width: 495px;
    right: 28px;
    z-index: 1;
    pointer-events: none;
}

.about-inner {
    position: absolute;
    top: 0;
    left: 0;
    overflow: hidden;
    border-radius: 44px;
    height: 100%;
    width: 100%;
    padding: 0 64px;
    display: flex;
    align-items: center;
}

.about-inner::after {
    content: '';
    position: absolute;
    inset: 0;
    opacity: 0;
    visibility: hidden;
    transition: .2s;
    background: linear-gradient(0deg,rgba(238,11,75,.6) 0,rgba(238,11,75,.6) 100%);
    z-index: 0;
}

.about-inner:hover::after {
    opacity: 1;
    visibility: visible;
}

.about p, 
.about span {
    color: var(--White);
    line-height: 100%;
    letter-spacing: .8;
    text-transform: uppercase;
}

.about p span {
    margin-top: 4px;
    display: block;
    font-size: 20px;
    font-weight: 700;
    text-transform: uppercase;
}

.about-content {
    display: flex;
    align-items: center;
    gap: 26px;
}

.about p {
    font-weight: 800;
    font-size: 40px;
    position: relative;
    z-index: 1;
}

.about-play {
    background: #ee0b4b;
    width: 90px;
    height: 90px;
    align-items: center;
    display: flex;
    justify-content: center;
    gap: 10px;
    cursor: pointer;
    z-index: 1;
    border-radius: 64px;
}

.about {
    margin-top: 40px;
}

@media (max-width: 1040px) {
    .about-inner {
        padding: 0 24px;
    }
    .about-play {
        width: 60px;
        height: 60px;
    }
    .about img {
        display: none;
    }
    .about-wrapper {
        height: 136px;
    }
    .about {
    margin-top: 130px;
}
}

</style>