info.onCountdownEnd(function () {
    sprites.destroyAllSpritesOfKind(SpriteKind.Projectile)
    scroller.scrollBackgroundWithSpeed(0, 0)
    animation.runImageAnimation(
    Player_1,
    assets.animation`Mario Victory Scrapped`,
    200,
    false
    )
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    info.changeLifeBy(-1)
})
info.onLifeZero(function () {
    game.gameOver(false)
    info.stopCountdown()
    sprites.destroyAllSpritesOfKind(SpriteKind.Projectile)
    scroller.scrollBackgroundWithSpeed(0, 0)
    animation.runImageAnimation(
    Player_1,
    assets.animation`Mario Death`,
    100,
    false
    )
})
let Goomba: Sprite = null
let Player_1: Sprite = null
Player_1 = sprites.create(assets.image`Mario`, SpriteKind.Player)
controller.moveSprite(Player_1, 0, 100)
scene.setBackgroundImage(assets.image`Random Background`)
scroller.scrollBackgroundWithSpeed(-90, 0)
info.startCountdown(99)
info.setLife(4)
animation.runImageAnimation(
Player_1,
assets.animation`Mario Running`,
100,
true
)
forever(function () {
    while (info.countdown() > 0) {
        Goomba = sprites.createProjectileFromSide(assets.image`Goomba`, -90, 0)
        animation.runImageAnimation(
        Goomba,
        assets.animation`Goomba Walking`,
        500,
        true
        )
        Goomba.y = randint(25, 115)
        pause(randint(500, 1000))
    }
})
