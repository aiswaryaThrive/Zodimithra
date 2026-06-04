<aside class="left-sidebar" data-sidebarbg="skin6">
    <!-- Sidebar scroll-->
    <div class="scroll-sidebar" data-sidebarbg="skin6">
        <!-- Sidebar navigation-->
        <nav class="sidebar-nav">
            <ul id="sidebarnav">
                <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="/"
                        aria-expanded="false"><i data-feather="home" class="feather-icon"></i><span
                            class="hide-menu">Dashboard</span></a></li>
                <li class="list-divider"></li>

                <li class="sidebar-item"> <a class="sidebar-link has-arrow" href="javascript:void(0)"
                    aria-expanded="false"><i data-feather="users" class="feather-icon"></i><span
                        class="hide-menu">Users </span></a>
                    <ul aria-expanded="false" class="collapse  first-level base-level-line">
                        <li class="sidebar-item"><a href="{{ route('astrologer.index') }}" class="sidebar-link"><span
                                    class="hide-menu"> Astrologers
                                </span></a>
                        </li>
                        <li class="sidebar-item"><a href="{{ route('customer.index') }}" class="sidebar-link"><span
                                    class="hide-menu"> Customers
                                </span></a>
                        </li>
                    </ul>
                </li>

                <li class="sidebar-item"> <a class="sidebar-link has-arrow" href="javascript:void(0)"
                    aria-expanded="false"><i data-feather="list" class="feather-icon"></i>
                    <span class="hide-menu">Plans & Subscriptions</span></a>
                    <ul aria-expanded="false" class="collapse  first-level base-level-line">
                        <li class="sidebar-item"><a href="{{ route('plans.index') }}" class="sidebar-link"><span
                                    class="hide-menu"> Plans
                                </span></a>
                        </li>
                        <li class="sidebar-item"><a href="{{ route('subscriptions.index') }}" class="sidebar-link"><span
                                    class="hide-menu"> Subscriptions
                                </span></a>
                        </li>
                    </ul>
                </li>

            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="/services"><i data-feather="file-text" class="feather-icon"></i><span class="hide-menu">Services Management</span></a></li>    

            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="/contents"><i data-feather="file-text" class="feather-icon"></i><span class="hide-menu">Content Management</span></a></li>
            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="{{ route('spec.index') }}"><i data-feather="star" class="feather-icon"></i><span class="hide-menu">Specializations</span></a></li>

            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="{{ route('wellbeing-categories.index') }}"><i data-feather="heart" class="feather-icon"></i><span class="hide-menu">Wellbeing Categories</span></a></li>

            <li class="sidebar-item"> <a class="sidebar-link has-arrow" href="javascript:void(0)"
                aria-expanded="false"><i data-feather="music" class="feather-icon"></i>
                <span class="hide-menu">Mantra Management</span></a>
                <ul aria-expanded="false" class="collapse  first-level base-level-line">
                    <li class="sidebar-item"><a href="/admin/mantras" class="sidebar-link"><span
                                class="hide-menu"> Mantras
                            </span></a>
                    </li>
                    <li class="sidebar-item"><a href="/admin/mantra-categories" class="sidebar-link"><span
                                class="hide-menu"> Categories
                            </span></a>
                    </li>
                    <li class="sidebar-item"><a href="{{ route('daily-mantras.index') }}" class="sidebar-link"><span
                                class="hide-menu"> Daily Mantras
                            </span></a>
                    </li>
                </ul>
            </li>

            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="/admin/creators"><i data-feather="users" class="feather-icon"></i><span class="hide-menu">Authors & Healers</span></a></li>
            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="/admin/creator-roles"><i data-feather="briefcase" class="feather-icon"></i><span class="hide-menu">Global Roles</span></a></li>
            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="/admin/healing-bookings"><i data-feather="calendar" class="feather-icon"></i><span class="hide-menu">Healing Sessions</span></a></li>
            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="/admin/healing-services"><i data-feather="activity" class="feather-icon"></i><span class="hide-menu">Healing Services</span></a></li>
            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="{{ route('admin.dhyana.index') }}"><i data-feather="headphones" class="feather-icon"></i><span class="hide-menu">Dhyana</span></a></li>
            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="{{ route('admin.availabilities.index') }}"><i data-feather="calendar" class="feather-icon"></i><span class="hide-menu">Services Availability </span></a></li>
            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="/admin/languages"><i data-feather="globe" class="feather-icon"></i><span class="hide-menu">Languages</span></a></li>

            <li class="sidebar-item"> <a class="sidebar-link has-arrow" href="javascript:void(0)"
                aria-expanded="false"><i data-feather="sun" class="feather-icon"></i>
                <span class="hide-menu">E-Pooja</span></a>
                <ul aria-expanded="false" class="collapse  first-level base-level-line">
                    <li class="sidebar-item"><a href="{{ route('admin.poojas.index') }}" class="sidebar-link"><span class="hide-menu"> Poojas</span></a></li>
                    <li class="sidebar-item"><a href="{{ route('admin.pooja-categories.index') }}" class="sidebar-link"><span class="hide-menu"> Categories</span></a></li>
                    <li class="sidebar-item"><a href="{{ route('admin.pooja-bookings.index') }}" class="sidebar-link"><span class="hide-menu"> Bookings</span></a></li>
                </ul>
            </li>

            <li class="sidebar-item"> <a class="sidebar-link has-arrow" href="javascript:void(0)"
                aria-expanded="false"><i data-feather="grid" class="feather-icon"></i>
                <span class="hide-menu">Vastu Shastra</span></a>
                <ul aria-expanded="false" class="collapse  first-level base-level-line">
                    <li class="sidebar-item"><a href="{{ route('admin.vastus.index') }}" class="sidebar-link"><span class="hide-menu"> Vastu Services</span></a></li>
                    <li class="sidebar-item"><a href="{{ route('admin.vastu-categories.index') }}" class="sidebar-link"><span class="hide-menu"> Categories</span></a></li>
                    <li class="sidebar-item"><a href="{{ route('admin.vastu-bookings.index') }}" class="sidebar-link"><span class="hide-menu"> Bookings</span></a></li>
                    <li class="sidebar-item"><a href="{{ route('admin.vastu-rules.index') }}" class="sidebar-link"><span class="hide-menu"> Rules</span></a></li>
                </ul>
            </li>
            <li class="sidebar-item"> <a class="sidebar-link has-arrow" href="javascript:void(0)"
                aria-expanded="false"><i data-feather="hash" class="feather-icon"></i>
                <span class="hide-menu">Numerology</span></a>
                <ul aria-expanded="false" class="collapse  first-level base-level-line">
                    <li class="sidebar-item"><a href="{{ route('admin.numerology.index') }}" class="sidebar-link"><span class="hide-menu"> Services</span></a></li>
                    <li class="sidebar-item"><a href="{{ route('admin.numerology-bookings.index') }}" class="sidebar-link"><span class="hide-menu"> Bookings</span></a></li>
                </ul>
            </li>

            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="/admin/tarot-cards"><i data-feather="layers" class="feather-icon"></i><span class="hide-menu">Tarot Cards</span></a></li>

            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="{{ route('astrovlogs.index') }}"><i data-feather="video" class="feather-icon"></i><span class="hide-menu">Astrovlogs</span></a></li>

            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="/payouts"><i data-feather="dollar-sign" class="feather-icon"></i><span class="hide-menu">Payout Report</span></a></li>

             <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="/live-sessions-astrologers"><i data-feather="video" class="feather-icon"></i><span class="hide-menu">Live Sessions</span></a></li>

            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="/reviews"><i data-feather="star" class="feather-icon"></i><span class="hide-menu">Reviews & Rating</span></a></li>

           
            <li class="list-divider"></li>

            <li class="sidebar-item"> <a class="sidebar-link has-arrow" href="javascript:void(0)"
                    aria-expanded="false"><i data-feather="help-circle" class="feather-icon"></i><span
                        class="hide-menu">Miscelleneous </span></a>
                <ul aria-expanded="false" class="collapse  first-level base-level-line">
                    <li class="sidebar-item"><a href="{{ route('tags.index') }}" class="sidebar-link"><span
                                class="hide-menu"> Tags
                            </span></a>
                    </li>
                </ul>
            </li>

            <li class="sidebar-item"> <a class="sidebar-link sidebar-link" href="/settings"><i data-feather="settings" class="feather-icon"></i><span class="hide-menu">Settings</span></a></li>
                
            </ul>
        </nav>
    </div>
</aside>