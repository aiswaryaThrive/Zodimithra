<?php

use App\Models\BabyName;
use App\Services\BabyNameService;
use Illuminate\Support\Collection;

it('defaults to the app locale and returns it in the response', function () {
    app()->setLocale('te');

    $this->mock(BabyNameService::class, function ($mock) {
        $mock->shouldReceive('generate')
            ->once()
            ->with('Ashwini', 'male', 'te')
            ->andReturn(collect([
                [
                    'name' => 'చేతన్',
                    'meaning' => 'జీవితం మరియు చైతన్యం',
                    'nakshatra' => 'అశ్విని',
                    'rashi' => 'మేష',
                    'gender' => 'male',
                ],
            ]));
    });

    $response = $this->postJson('/api/baby-names/generate', [
        'nakshatra' => 'Ashwini',
        'gender' => 'male',
        'rashi' => 'Mesha',
    ]);

    $response
        ->assertOk()
        ->assertJsonPath('locale', 'te')
        ->assertJsonPath('names.0.name', 'చేతన్');

    expect(app()->getLocale())->toBe('te');
});

it('localizes translated baby-name fields and falls back when missing', function () {
    BabyName::create([
        'name' => 'Chetan',
        'meaning' => 'Consciousness, life',
        'nakshatra' => 'Ashwini',
        'rashi' => 'Mesha',
        'gender' => 'male',
        'language' => 'Sanskrit',
    ]);

    BabyName::create([
        'name' => 'Aarav',
        'meaning' => 'Calm',
        'nakshatra' => 'Ashwini',
        'rashi' => 'Mesha',
        'gender' => 'male',
        'language' => 'Sanskrit',
    ]);

    $service = app(BabyNameService::class);

    $names = $service->generate('Ashwini', 'male', 'hi');

    expect($names)->toBeInstanceOf(Collection::class);
    expect($names)->toHaveCount(2);
    expect($names->first())->toMatchArray([
        'name' => 'चेतन',
        'meaning' => 'चेतना, जीवन',
        'nakshatra' => 'अश्विनी',
        'rashi' => 'मेष',
        'gender' => 'male',
    ]);
    expect($names->get(1))->toMatchArray([
        'name' => 'Aarav',
        'meaning' => 'Calm',
        'nakshatra' => 'अश्विनी',
        'rashi' => 'मेष',
        'gender' => 'male',
    ]);
});

it('prefers locale-matched records when the requested locale has a localized row', function () {
    BabyName::create([
        'name' => 'Chetan',
        'meaning' => 'Consciousness, life',
        'nakshatra' => 'Ashwini',
        'rashi' => 'Mesha',
        'gender' => 'male',
        'language' => 'Sanskrit',
    ]);

    BabyName::create([
        'name' => 'ചേതൻ',
        'meaning' => 'ബോധവും ജീവനും',
        'nakshatra' => 'Ashwini',
        'rashi' => 'Mesha',
        'gender' => 'male',
        'language' => 'Malayalam',
    ]);

    $names = app(BabyNameService::class)->generate('Ashwini', 'male', 'ml');

    expect($names->first())->toMatchArray([
        'name' => 'ചേതൻ',
        'meaning' => 'ബോധവും ജീവനും',
        'nakshatra' => 'അശ്വിനി',
        'rashi' => 'മേഷം',
        'gender' => 'male',
    ]);
});
