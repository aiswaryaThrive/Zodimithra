<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class VastuRulesSeeder extends Seeder
{
    private function getCardinalDirection($degree) {
        $d = fmod((fmod($degree, 360) + 360), 360);
        if ($d >= 337.5 || $d < 22.5) return 'N';
        if ($d >= 22.5 && $d < 67.5) return 'NE';
        if ($d >= 67.5 && $d < 112.5) return 'E';
        if ($d >= 112.5 && $d < 157.5) return 'SE';
        if ($d >= 157.5 && $d < 202.5) return 'S';
        if ($d >= 202.5 && $d < 247.5) return 'SW';
        if ($d >= 247.5 && $d < 292.5) return 'W';
        if ($d >= 292.5 && $d < 337.5) return 'NW';
        return '';
    }

    public function run(): void
    {
        DB::table('vastu_rules')->truncate();

        $rules = [
            /* BEDROOM */
            ['room_type'=>'bedroom','min_degree'=>202.5,'max_degree'=>247.5,'type'=>'auspicious','message'=>'SW bedroom is ideal for stability.','tip'=>'Sleep with head towards South.'],
            ['room_type'=>'bedroom','min_degree'=>157.5,'max_degree'=>202.5,'type'=>'neutral','message'=>'South bedroom is acceptable.','tip'=>'Keep lighting warm.'],
            ['room_type'=>'bedroom','min_degree'=>247.5,'max_degree'=>292.5,'type'=>'neutral','message'=>'West bedroom is okay.','tip'=>'Avoid clutter.'],
            ['room_type'=>'bedroom','min_degree'=>112.5,'max_degree'=>157.5,'type'=>'avoid','message'=>'SE bedroom may cause stress.','tip'=>'Avoid electronics near bed.'],
            ['room_type'=>'bedroom','min_degree'=>67.5,'max_degree'=>112.5,'type'=>'avoid','message'=>'East bedroom may disturb sleep.','tip'=>'Use calming colors.'],
            ['room_type'=>'bedroom','min_degree'=>22.5,'max_degree'=>67.5,'type'=>'avoid','message'=>'NE bedroom affects mental peace.','tip'=>'Avoid heavy furniture.'],
            ['room_type'=>'bedroom','min_degree'=>292.5,'max_degree'=>337.5,'type'=>'neutral','message'=>'NW bedroom is acceptable.','tip'=>'Maintain ventilation.'],
            ['room_type'=>'bedroom','min_degree'=>337.5,'max_degree'=>22.5,'type'=>'neutral','message'=>'North bedroom is okay.','tip'=>'Keep room airy.'],

            /* KITCHEN */
            ['room_type'=>'kitchen','min_degree'=>112.5,'max_degree'=>157.5,'type'=>'auspicious','message'=>'SE kitchen is ideal.','tip'=>'Cook facing East.'],
            ['room_type'=>'kitchen','min_degree'=>157.5,'max_degree'=>202.5,'type'=>'neutral','message'=>'South kitchen is manageable.','tip'=>'Ensure ventilation.'],
            ['room_type'=>'kitchen','min_degree'=>67.5,'max_degree'=>112.5,'type'=>'neutral','message'=>'East kitchen is acceptable.','tip'=>'Keep clean.'],
            ['room_type'=>'kitchen','min_degree'=>202.5,'max_degree'=>247.5,'type'=>'avoid','message'=>'SW kitchen causes imbalance.','tip'=>'Avoid fire in this direction.'],
            ['room_type'=>'kitchen','min_degree'=>22.5,'max_degree'=>67.5,'type'=>'avoid','message'=>'NE kitchen is highly inauspicious.','tip'=>'Avoid stove placement here.'],
            ['room_type'=>'kitchen','min_degree'=>247.5,'max_degree'=>292.5,'type'=>'neutral','message'=>'West kitchen is average.','tip'=>'Use light colors.'],
            ['room_type'=>'kitchen','min_degree'=>292.5,'max_degree'=>337.5,'type'=>'neutral','message'=>'NW kitchen is acceptable.','tip'=>'Ensure airflow.'],
            ['room_type'=>'kitchen','min_degree'=>337.5,'max_degree'=>22.5,'type'=>'avoid','message'=>'North kitchen may affect finances.','tip'=>'Keep clutter-free.'],

            /* POOJA ROOM */
            ['room_type'=>'pujaRoom','min_degree'=>22.5,'max_degree'=>67.5,'type'=>'auspicious','message'=>'NE is best for pooja.','tip'=>'Face East while praying.'],
            ['room_type'=>'pujaRoom','min_degree'=>67.5,'max_degree'=>112.5,'type'=>'neutral','message'=>'East pooja is acceptable.','tip'=>'Keep it clean.'],
            ['room_type'=>'pujaRoom','min_degree'=>337.5,'max_degree'=>22.5,'type'=>'neutral','message'=>'North pooja is okay.','tip'=>'Maintain calm environment.'],
            ['room_type'=>'pujaRoom','min_degree'=>202.5,'max_degree'=>247.5,'type'=>'avoid','message'=>'SW pooja is not recommended.','tip'=>'Avoid placing idols here.'],
            ['room_type'=>'pujaRoom','min_degree'=>157.5,'max_degree'=>202.5,'type'=>'avoid','message'=>'South pooja is inauspicious.','tip'=>'Keep this area closed.'],
            ['room_type'=>'pujaRoom','min_degree'=>112.5,'max_degree'=>157.5,'type'=>'avoid','message'=>'SE pooja not ideal.','tip'=>'Avoid fire elements.'],
            ['room_type'=>'pujaRoom','min_degree'=>247.5,'max_degree'=>292.5,'type'=>'neutral','message'=>'West pooja is average.','tip'=>'Use soft lighting.'],
            ['room_type'=>'pujaRoom','min_degree'=>292.5,'max_degree'=>337.5,'type'=>'neutral','message'=>'NW pooja is acceptable.','tip'=>'Keep area peaceful.'],

            /* LIVING ROOM */
            ['room_type'=>'livingRoom','min_degree'=>337.5,'max_degree'=>22.5,'type'=>'auspicious','message'=>'North living room attracts opportunities.','tip'=>'Keep entrance open.'],
            ['room_type'=>'livingRoom','min_degree'=>67.5,'max_degree'=>112.5,'type'=>'auspicious','message'=>'East living room brings positivity.','tip'=>'Allow sunlight.'],
            ['room_type'=>'livingRoom','min_degree'=>22.5,'max_degree'=>67.5,'type'=>'neutral','message'=>'NE living room is decent.','tip'=>'Avoid heavy furniture.'],
            ['room_type'=>'livingRoom','min_degree'=>112.5,'max_degree'=>157.5,'type'=>'neutral','message'=>'SE living room is manageable.','tip'=>'Keep balanced lighting.'],
            ['room_type'=>'livingRoom','min_degree'=>157.5,'max_degree'=>202.5,'type'=>'neutral','message'=>'South living room is okay.','tip'=>'Use light colors.'],
            ['room_type'=>'livingRoom','min_degree'=>202.5,'max_degree'=>247.5,'type'=>'avoid','message'=>'SW living room blocks energy.','tip'=>'Avoid seating here.'],
            ['room_type'=>'livingRoom','min_degree'=>247.5,'max_degree'=>292.5,'type'=>'neutral','message'=>'West living room is acceptable.','tip'=>'Keep it airy.'],
            ['room_type'=>'livingRoom','min_degree'=>292.5,'max_degree'=>337.5,'type'=>'neutral','message'=>'NW living room is okay.','tip'=>'Ensure ventilation.'],

            /* BATHROOM */
            ['room_type'=>'bathroom','min_degree'=>292.5,'max_degree'=>337.5,'type'=>'auspicious','message'=>'NW bathroom is ideal.','tip'=>'Maintain hygiene.'],
            ['room_type'=>'bathroom','min_degree'=>247.5,'max_degree'=>292.5,'type'=>'neutral','message'=>'West bathroom is acceptable.','tip'=>'Ensure drainage.'],
            ['room_type'=>'bathroom','min_degree'=>157.5,'max_degree'=>202.5,'type'=>'neutral','message'=>'South bathroom is manageable.','tip'=>'Keep dry.'],
            ['room_type'=>'bathroom','min_degree'=>202.5,'max_degree'=>247.5,'type'=>'avoid','message'=>'SW bathroom is not recommended.','tip'=>'Avoid water stagnation.'],
            ['room_type'=>'bathroom','min_degree'=>22.5,'max_degree'=>67.5,'type'=>'avoid','message'=>'NE bathroom is highly inauspicious.','tip'=>'Keep extremely clean.'],
            ['room_type'=>'bathroom','min_degree'=>67.5,'max_degree'=>112.5,'type'=>'neutral','message'=>'East bathroom is average.','tip'=>'Use ventilation.'],
            ['room_type'=>'bathroom','min_degree'=>112.5,'max_degree'=>157.5,'type'=>'neutral','message'=>'SE bathroom is acceptable.','tip'=>'Avoid heat sources nearby.'],
            ['room_type'=>'bathroom','min_degree'=>337.5,'max_degree'=>22.5,'type'=>'neutral','message'=>'North bathroom is okay.','tip'=>'Keep odor-free.'],
        ];

        // Ensure we supply direction which is a required DB field
        $updatedRules = array_map(function($rule) {
            $rule['direction'] = $this->getCardinalDirection($rule['min_degree']);
            return $rule;
        }, $rules);

        DB::table('vastu_rules')->insert($updatedRules);
    }
}
