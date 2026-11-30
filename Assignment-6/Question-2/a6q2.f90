program a6q2
    implicit none
    integer :: w(5,5), p(6), i, j, k, l, t, total, small
    character :: v(5) = (/ 'a', 'b', 'c', 'd', 'e' /)
    open(10, file='in_a6q2.txt')
    open(20, file='out_a6q2.txt')
    do i = 1, 5
        read(10,*) (w(i,j), j = 1, 5)
    end do
    do t = 1, 3
        read(10,*) p
        total = weight(p)
        if (total > 0) then
            write(20,'(6a2, a, i3)') v(p), '  Hamilton circuit, weight =', total
        else
            write(20,'(6a2, a)') v(p), '  not a Hamilton circuit'
        end if
    end do
    small = 9999
    do t = 1, 2
        if (t == 1) write(20,*) 'All Hamilton circuits'
        if (t == 2) write(20,*) 'Minimum weight =', small
        do i = 2, 5
            do j = 2, 5
                do k = 2, 5
                    do l = 2, 5
                        p = (/ 1, i, j, k, l, 1 /)
                        total = weight(p)
                        if (total == 0 .or. i > l) cycle
                        small = min(small, total)
                        if (t == 1 .or. total == small) write(20,'(6a2, i5)') v(p), total
                    end do
                end do
            end do
        end do
    end do
contains
    integer function weight(q)
        integer, intent(in) :: q(6)
        integer :: r
        weight = 0
        if (q(1) /= q(6)) return
        do r = 1, 5
            if (count(q(1:5) == r) /= 1) return
        end do
        do r = 1, 5
            weight = weight + w(q(r),q(r+1))
        end do
    end function weight
end program a6q2
