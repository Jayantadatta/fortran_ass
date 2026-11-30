program a6q3
    implicit none
    integer :: d(8,8), i, j, k, t, wt
    character :: v(8) = (/ 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'z' /)
    open(10, file='in_a6q3.txt')
    open(20, file='out_a6q3.txt')
    d = 9999
    do i = 1, 8
        d(i,i) = 0
    end do
    do t = 1, 12
        read(10,*) i, j, wt
        d(i,j) = wt
        d(j,i) = wt
    end do
    do i = 1, 8
        do j = 1, 8
            do k = 1, 8
                d(j,k) = min(d(j,k), d(j,i) + d(i,k))
            end do
        end do
    end do
    write(20,'(a4, 8a5)') ' ', v
    do i = 1, 8
        write(20,'(a4, 8i5)') v(i), (d(i,j), j = 1, 8)
    end do
    do t = 1, 5
        read(10,*) i, j
        write(20,*) v(i), ' to ', v(j), ' =', d(i,j)
    end do
end program a6q3
