program a6q2
    implicit none
    integer :: w(5,5), p(6), best(6,12)
    integer :: i, j, k, l, t, m, nt, total, small, nb
    character(len=1) :: c(6)
    character(len=5) :: v = 'abcde'
    open(10, file='in_a6q2.txt')
    open(20, file='out_a6q2.txt')
    do i = 1, 5
        read(10,*) (w(i,j), j = 1, 5)
    end do
    read(10,*) nt
    write(20,*) 'Checking the given circuits'
    do t = 1, nt
        read(10,*) (c(i), i = 1, 6)
        do i = 1, 6
            p(i) = index(v, c(i))
        end do
        total = weight(p)
        if (total > 0) then
            write(20,'(6a2, a, i4)') c, '   Hamilton circuit, total weight = ', total
        else
            write(20,'(6a2, a)') c, '   not a Hamilton circuit'
        end if
    end do
    write(20,*)
    write(20,*) 'All Hamilton circuits starting from a'
    write(20,'(a)') ' Circuit        Weight'
    small = 9999
    nb = 0
    do i = 2, 5
        do j = 2, 5
            do k = 2, 5
                do l = 2, 5
                    p = (/ 1, i, j, k, l, 1 /)
                    total = weight(p)
                    if (total < 0 .or. i > l) cycle
                    write(20,'(6a2, i8)') (v(p(m):p(m)), m = 1, 6), total
                    if (total < small) then
                        small = total
                        nb = 0
                    end if
                    if (total == small) then
                        nb = nb + 1
                        best(:,nb) = p
                    end if
                end do
            end do
        end do
    end do
    write(20,*)
    write(20,'(a, i4)') ' Minimum total weight = ', small
    write(20,*) 'Hamilton circuit(s) with minimum total weight:'
    do t = 1, nb
        write(20,'(6a2)') (v(best(m,t):best(m,t)), m = 1, 6)
    end do
contains
    integer function weight(q)
        integer, intent(in) :: q(6)
        integer :: r, s
        weight = -1
        if (q(1) /= q(6)) return
        if (minval(q) < 1) return
        do r = 1, 5
            do s = r + 1, 5
                if (q(r) == q(s)) return
            end do
        end do
        do r = 1, 5
            if (w(q(r),q(r+1)) == 0) return
        end do
        weight = 0
        do r = 1, 5
            weight = weight + w(q(r),q(r+1))
        end do
    end function weight
end program a6q2
